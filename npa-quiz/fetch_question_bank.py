#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""下載、解壓縮並分類警政署計程車題庫。"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import ssl
import sys
import time
import zipfile
from datetime import datetime
from io import BytesIO
from pathlib import Path
from urllib.parse import unquote

import requests
from pypdf import PdfReader
from requests.adapters import HTTPAdapter

BASE_DIR = Path(__file__).resolve().parent
DOWNLOAD_PAGE = "https://tx3.npa.gov.tw/NM112-512WebE/download"
PREPARE_URL = "https://tx3.npa.gov.tw/NM112-512WebE/download/downloadQuestionBank"
DOWNLOAD_URL = "https://tx3.npa.gov.tw/NM112-512WebE/download/downloadQuestionBank1"
USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/131.0.0.0 Safari/537.36"
)
MAX_RETRIES = 3
SLEEP_SECONDS = 2
COOLDOWN_EVERY = 4
COOLDOWN_SECONDS = 45
RETRY_WAIT_SECONDS = 5
TIMEOUT_WAIT_SECONDS = 60

COUNTIES = {
    "臺北市": "A",
    "新北市": "F",
    "桃園市": "H",
    "臺中市": "B",
    "臺南市": "D",
    "高雄市": "E",
    "基隆市": "C",
    "新竹市": "O",
    "嘉義市": "I",
    "新竹縣": "J",
    "苗栗縣": "K",
    "彰化縣": "N",
    "南投縣": "M",
    "雲林縣": "P",
    "嘉義縣": "Q",
    "屏東縣": "T",
    "宜蘭縣": "G",
    "花蓮縣": "U",
    "臺東縣": "V",
    "澎湖縣": "X",
    "金門縣": "W",
    "連江縣": "Z",
}

RAW_DIR = BASE_DIR / "原始下載"
TRUE_FALSE_DIR = BASE_DIR / "是非"
MULTIPLE_DIR = BASE_DIR / "選擇"
UNCLASSIFIED_DIR = BASE_DIR / "未分類"
HISTORY_DIR = BASE_DIR / "歷史版本"
MANIFEST_PATH = BASE_DIR / "manifest.json"


def now_stamp() -> str:
    return datetime.now().strftime("%Y-%m-%d_%H%M")


def now_iso() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def normalize_county_name(name: str) -> str:
    text = (name or "").strip().replace("台", "臺")
    if text.lower() == "all":
        return "all"
    if text in COUNTIES:
        return text
    for official in COUNTIES:
        if official.startswith(text) or official.replace("市", "").replace("縣", "") == text:
            return official
    raise ValueError(
        f"無法辨識縣市「{name}」。請輸入例如 臺北市、台北市，或 all 下載全部 22 縣市。"
    )


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="下載並分類警政署計程車題庫")
    parser.add_argument(
        "--county",
        default="all",
        help="縣市名稱，預設 all（22 個縣市全部下載）；也可指定單一縣市，例如 臺北市",
    )
    return parser.parse_args()


def load_manifest() -> dict:
    if not MANIFEST_PATH.exists():
        return {"files": {}}
    try:
        return json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return {"files": {}}


def save_manifest(manifest: dict) -> None:
    MANIFEST_PATH.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


def extract_csrf(html: str) -> tuple[str, str]:
    token_match = re.search(
        r'<meta[^>]*name=["\']_csrf["\'][^>]*content=["\']([^"\']+)["\']',
        html,
        re.I,
    ) or re.search(
        r'<meta[^>]*content=["\']([^"\']+)["\'][^>]*name=["\']_csrf["\']',
        html,
        re.I,
    )
    header_match = re.search(
        r'<meta[^>]*name=["\']_csrf_header["\'][^>]*content=["\']([^"\']+)["\']',
        html,
        re.I,
    ) or re.search(
        r'<meta[^>]*content=["\']([^"\']+)["\'][^>]*name=["\']_csrf_header["\']',
        html,
        re.I,
    )
    if not token_match:
        raise RuntimeError("下載頁沒有讀到 CSRF，網站可能改版或暫時無法連線。")
    header_name = header_match.group(1) if header_match else "X-CSRF-TOKEN"
    return token_match.group(1), header_name


def filename_from_disposition(header: str | None, fallback: str) -> str:
    if not header:
        return fallback
    utf_match = re.search(r"filename\*\s*=\s*UTF-8''([^;]+)", header, re.I)
    if utf_match:
        return Path(unquote(utf_match.group(1).strip().strip('"'))).name
    plain_match = re.search(r'filename\s*=\s*"([^"]+)"', header, re.I) or re.search(
        r"filename\s*=\s*([^;]+)", header, re.I
    )
    if plain_match:
        return Path(plain_match.group(1).strip().strip('"')).name
    return fallback


class SystemCertAdapter(HTTPAdapter):
    """Use the operating system certificate store so government sites can verify."""

    def init_poolmanager(self, *args, **kwargs):
        kwargs["ssl_context"] = ssl.create_default_context()
        return super().init_poolmanager(*args, **kwargs)

    def proxy_manager_for(self, *args, **kwargs):
        kwargs["ssl_context"] = ssl.create_default_context()
        return super().proxy_manager_for(*args, **kwargs)


def new_session() -> requests.Session:
    session = requests.Session()
    session.headers.update({"User-Agent": USER_AGENT})
    session.mount("https://", SystemCertAdapter())
    return session


def fetch_csrf(session: requests.Session) -> tuple[str, str]:
    response = session.get(DOWNLOAD_PAGE, timeout=60)
    response.raise_for_status()
    response.encoding = response.apparent_encoding or "utf-8"
    return extract_csrf(response.text)


def looks_like_json(response: requests.Response) -> bool:
    content_type = (response.headers.get("Content-Type") or "").lower()
    text = response.text.lstrip() if response.content else ""
    return "json" in content_type or text.startswith("{")


def download_once(
    session: requests.Session,
    traffic: list[str],
    city: str | None,
    fallback_name: str,
) -> tuple[bytes, str]:
    csrf, header_name = fetch_csrf(session)
    payload = {"traffic": traffic}
    if city:
        payload["city"] = city

    prepare = session.post(
        PREPARE_URL,
        data={"downloadForm": json.dumps(payload, ensure_ascii=False, separators=(",", ":"))},
        headers={
            header_name: csrf,
            "Referer": DOWNLOAD_PAGE,
            "X-Requested-With": "XMLHttpRequest",
        },
        timeout=60,
    )
    prepare.raise_for_status()
    if not looks_like_json(prepare):
        raise RuntimeError("準備下載時沒有拿到 JSON，可能是 CSRF 失效。")
    prepare_data = prepare.json()
    if not prepare_data.get("result") or not prepare_data.get("msg"):
        raise RuntimeError(f"準備下載失敗：{prepare_data}")

    download = session.post(
        DOWNLOAD_URL,
        data={"_csrf": csrf, "token": prepare_data["msg"]},
        headers={"Referer": DOWNLOAD_PAGE},
        timeout=180,
    )
    download.raise_for_status()
    content = download.content or b""
    filename = filename_from_disposition(
        download.headers.get("Content-Disposition"),
        fallback_name,
    )
    if content.startswith(b"%PDF-") or content.startswith(b"PK"):
        return content, filename
    preview = content[:200].decode("utf-8", errors="replace")
    raise RuntimeError(f"下載內容不是 PDF 或 ZIP。開頭內容：{preview}")


def download_with_retry(
    session: requests.Session,
    traffic: list[str],
    city: str | None,
    fallback_name: str,
) -> tuple[bytes, str, requests.Session]:
    last_error: Exception | None = None
    current = session
    for attempt in range(1, MAX_RETRIES + 1):
        try:
            content, filename = download_once(current, traffic, city, fallback_name)
            return content, filename, current
        except Exception as exc:  # noqa: BLE001 - retry any download failure
            last_error = exc
            print(f"  第 {attempt} 次下載失敗：{exc}")
            if attempt < MAX_RETRIES:
                wait_seconds = TIMEOUT_WAIT_SECONDS if "504" in str(exc) else RETRY_WAIT_SECONDS
                print(f"  等待 {wait_seconds} 秒後重新取得下載頁與 CSRF 再試一次。")
                time.sleep(wait_seconds)
                current = new_session()
    raise RuntimeError(f"下載失敗，已重試 {MAX_RETRIES} 次：{last_error}")


def safe_zip_members(zip_bytes: bytes) -> list[tuple[str, bytes]]:
    members: list[tuple[str, bytes]] = []
    with zipfile.ZipFile(BytesIO(zip_bytes)) as zf:
        for info in zf.infolist():
            raw_name = info.filename.replace("\\", "/")
            if raw_name.endswith("/"):
                continue
            if ".." in Path(raw_name).parts or ".." in raw_name:
                raise RuntimeError(f"ZIP 內含不安全路徑，已拒絕：{info.filename}")
            filename = Path(raw_name).name
            if not filename:
                continue
            data = zf.read(info)
            members.append((filename, data))
    return members


def classify_filename(filename: str) -> str:
    if "是非題" in filename:
        return "是非"
    if "選擇題" in filename:
        return "選擇"
    return "未分類"


def pdf_fingerprint(pdf_bytes: bytes) -> tuple[str, int, str | None]:
    if not pdf_bytes.startswith(b"%PDF-"):
        raise RuntimeError("檔案不是有效 PDF。")
    reader = PdfReader(BytesIO(pdf_bytes))
    pages = len(reader.pages)
    texts = []
    for page in reader.pages:
        texts.append(page.extract_text() or "")
    full_text = "".join(texts)
    compact = re.sub(r"\s+", "", full_text)
    fingerprint = hashlib.sha256(compact.encode("utf-8")).hexdigest()
    dates = re.findall(r"\d{2,3}/\d{1,2}/\d{1,2}", full_text)
    latest = None
    if dates:
        def date_key(value: str) -> tuple[int, int, int]:
            year, month, day = value.split("/")
            return int(year), int(month), int(day)

        latest = max(dates, key=date_key)
    return fingerprint, pages, latest


def unique_history_dir(stamp: str) -> Path:
    target = HISTORY_DIR / stamp
    if not target.exists():
        return target
    index = 2
    while True:
        candidate = HISTORY_DIR / f"{stamp}_{index}"
        if not candidate.exists():
            return candidate
        index += 1


def place_pdf(
    filename: str,
    pdf_bytes: bytes,
    manifest: dict,
    downloaded_at: str,
    summary: dict,
) -> None:
    category = classify_filename(filename)
    if category == "是非":
        dest_dir = TRUE_FALSE_DIR
    elif category == "選擇":
        dest_dir = MULTIPLE_DIR
    else:
        dest_dir = UNCLASSIFIED_DIR
        summary["unclassified"].append(filename)

    dest_dir.mkdir(parents=True, exist_ok=True)
    dest_path = dest_dir / filename
    fingerprint, pages, latest_date = pdf_fingerprint(pdf_bytes)
    relative_key = f"{category}/{filename}"
    previous = manifest.get("files", {}).get(relative_key)

    if dest_path.exists() and previous and previous.get("fingerprint") == fingerprint:
        summary["unchanged"].append(relative_key)
        previous["pages"] = pages
        previous["latest_update_date"] = latest_date
        previous["checked_at"] = downloaded_at
        manifest.setdefault("files", {})[relative_key] = previous
        return

    if dest_path.exists():
        old_stamp = (previous or {}).get("downloaded_at") or datetime.fromtimestamp(
            dest_path.stat().st_mtime
        ).strftime("%Y-%m-%d_%H%M")
        history_folder = unique_history_dir(str(old_stamp).replace(":", "").replace(" ", "_"))
        history_folder.mkdir(parents=True, exist_ok=True)
        history_target = history_folder / filename
        if history_target.exists():
            history_target = history_folder / f"{dest_path.stem}_{int(time.time())}{dest_path.suffix}"
        dest_path.replace(history_target)
        summary["updated"].append(relative_key)
    else:
        summary["new"].append(relative_key)

    dest_path.write_bytes(pdf_bytes)
    manifest.setdefault("files", {})[relative_key] = {
        "fingerprint": fingerprint,
        "pages": pages,
        "latest_update_date": latest_date,
        "downloaded_at": downloaded_at,
        "checked_at": downloaded_at,
        "path": str(dest_path),
    }


def save_raw(raw_folder: Path, filename: str, content: bytes) -> Path:
    raw_folder.mkdir(parents=True, exist_ok=True)
    target = raw_folder / filename
    if target.exists():
        stem = target.stem
        suffix = target.suffix
        target = raw_folder / f"{stem}_{int(time.time())}{suffix}"
    target.write_bytes(content)
    return target


def process_download(
    content: bytes,
    filename: str,
    raw_folder: Path,
    manifest: dict,
    downloaded_at: str,
    summary: dict,
) -> None:
    if content.startswith(b"PK"):
        raw_name = filename if filename.lower().endswith(".zip") else f"{Path(filename).stem}.zip"
        save_raw(raw_folder, raw_name, content)
        members = safe_zip_members(content)
        if not members:
            raise RuntimeError("ZIP 裡沒有檔案。")
        for member_name, member_bytes in members:
            if not member_bytes.startswith(b"%PDF-"):
                raise RuntimeError(f"ZIP 內的 {member_name} 不是有效 PDF。")
            place_pdf(member_name, member_bytes, manifest, downloaded_at, summary)
        return

    if content.startswith(b"%PDF-"):
        raw_name = filename if filename.lower().endswith(".pdf") else f"{Path(filename).stem}.pdf"
        save_raw(raw_folder, raw_name, content)
        place_pdf(Path(filename).name, content, manifest, downloaded_at, summary)
        return

    raise RuntimeError("下載內容既不是 ZIP 也不是 PDF。")


def expected_files(counties: list[str]) -> list[str]:
    names = ["是非/交通法令_是非題.pdf", "選擇/交通法令_選擇題.pdf"]
    for county in counties:
        names.append(f"是非/{county}_地理環境_是非題.pdf")
        names.append(f"選擇/{county}_地理環境_選擇題.pdf")
    return names


def print_summary(raw_folder: Path, summary: dict, counties: list[str]) -> None:
    print()
    print("========== 下載結果 ==========")
    print(f"原始 ZIP / PDF 放在：{raw_folder}")
    print(f"是非題資料夾：{TRUE_FALSE_DIR}")
    print(f"選擇題資料夾：{MULTIPLE_DIR}")

    def show(title: str, items: list[str]) -> None:
        print(f"{title}：{len(items)} 個")
        if items:
            for item in items:
                print(f"  - {item}")
        else:
            print("  （無）")

    show("新下載的檔案", summary["new"])
    show("內容有更新的檔案", summary["updated"])
    show("內容相同（未更新）", summary["unchanged"])
    if summary.get("failed"):
        print("下載失敗的項目：")
        for item in summary["failed"]:
            print(f"  - {item}")
    if summary["unclassified"]:
        print("有檔案無法判斷是非或選擇，已放到「未分類」：")
        for item in summary["unclassified"]:
            print(f"  - {item}")

    missing = []
    for relative in expected_files(counties):
        if not (BASE_DIR / relative).exists():
            missing.append(relative)
    if missing:
        print("缺少以下是非或選擇檔：")
        for item in missing:
            print(f"  - {item}")
    else:
        print("是非與選擇檔都已齊全。")
    print("==============================")


def resolve_counties(county_arg: str) -> list[str]:
    normalized = normalize_county_name(county_arg)
    if normalized == "all":
        return list(COUNTIES.keys())
    return [normalized]


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")

    args = parse_args()
    try:
        counties = resolve_counties(args.county)
    except ValueError as exc:
        print(str(exc))
        return 1

    TRUE_FALSE_DIR.mkdir(parents=True, exist_ok=True)
    MULTIPLE_DIR.mkdir(parents=True, exist_ok=True)
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    HISTORY_DIR.mkdir(parents=True, exist_ok=True)

    stamp = now_stamp()
    downloaded_at = now_iso()
    raw_folder = RAW_DIR / stamp
    raw_folder.mkdir(parents=True, exist_ok=True)

    manifest = load_manifest()
    summary = {"new": [], "updated": [], "unchanged": [], "unclassified": [], "failed": []}
    session = new_session()

    jobs: list[tuple[str, list[str], str | None, str]] = [
        ("交通法令", ["1", "2"], None, "交通法令.zip"),
    ]
    for county in counties:
        jobs.append(
            (
                f"{county}地理環境",
                ["3", "4"],
                COUNTIES[county],
                f"{county}_地理環境.zip",
            )
        )

    print(f"開始下載，縣市：{'、'.join(counties)}")
    print(f"這次原始檔資料夾：{raw_folder}")

    for index, (label, traffic, city, fallback_name) in enumerate(jobs):
        if index > 0:
            time.sleep(SLEEP_SECONDS)
        if index > 0 and index % COOLDOWN_EVERY == 0:
            print(f"已連續下載 {COOLDOWN_EVERY} 次，先休息 {COOLDOWN_SECONDS} 秒，避免網站逾時。")
            time.sleep(COOLDOWN_SECONDS)
            session = new_session()
        print(f"正在下載：{label}")
        try:
            content, filename, session = download_with_retry(session, traffic, city, fallback_name)
            if content.startswith(b"PK"):
                save_name = fallback_name
            else:
                save_name = filename or fallback_name
            process_download(
                content,
                save_name,
                raw_folder,
                manifest,
                downloaded_at,
                summary,
            )
            print(f"  完成：{label}")
        except Exception as exc:  # noqa: BLE001
            summary["failed"].append(f"{label}：{exc}")
            print(f"  失敗：{label}，先繼續下載其他縣市。")

    manifest["last_run_at"] = downloaded_at
    manifest["last_raw_folder"] = str(raw_folder)
    save_manifest(manifest)
    print_summary(raw_folder, summary, counties)
    return 1 if summary["failed"] else 0


if __name__ == "__main__":
    sys.exit(main())
