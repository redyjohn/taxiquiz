export function splitSourceText(text) {
  const raw = String(text || '')
  const match = raw.match(/^(.*?)(來源[:：][\s\S]*)$/)
  if (!match) {
    return { body: raw, source: '' }
  }
  return {
    body: match[1].trim(),
    source: match[2].trim(),
  }
}
