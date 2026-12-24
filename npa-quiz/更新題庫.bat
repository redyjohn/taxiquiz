@echo off
chcp 65001 >nul
cd /d "%~dp0"

if exist ".venv\Scripts\python.exe" (
  ".venv\Scripts\python.exe" fetch_question_bank.py --county all
) else (
  echo 找不到虛擬環境 .venv，請先依 README.txt 建立環境。
)

echo.
pause
