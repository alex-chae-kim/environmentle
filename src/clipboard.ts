/**
 * Copies text to the clipboard. Tries the async Clipboard API first, then the
 * legacy execCommand fallback (older browsers, non-HTTPS pages). Returns false
 * if neither worked so the caller can show the text for manual copying.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to the legacy method
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    // execCommand is deprecated but is the only fallback where the Clipboard API is missing.
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  } catch {
    return false
  }
}
