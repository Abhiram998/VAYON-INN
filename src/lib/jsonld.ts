/**
 * Safely serializes structured data for inline `<script type="application/ld+json">` tags.
 * Escapes HTML/script-sensitive characters and JavaScript line terminators to prevent
 * script-tag breakout or XSS when serialized values originate from dynamic sources.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
