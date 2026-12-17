export function encodeNtfyHeader(value: string): string {
  // Browser headers require byte strings. ntfy decodes RFC 2047 encoded words.
  if (/^[\x20-\x7e]*$/.test(value)) return value;

  const bytes = new TextEncoder().encode(value);
  const byteString = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('');
  return `=?UTF-8?B?${btoa(byteString)}?=`;
}
