// Strips punctuation that tools glue onto the end of a URL when they parse
// Markdown or prose badly, e.g. "[guide](https://…/how-many-pallets-fit-in-a-container)"
// becoming a request for ".../how-many-pallets-fit-in-a-container)".
//
// Safe because no CeyPall route ends in any of these characters. Applied in
// middleware as a 308 to the clean path.

const TRAILING_JUNK = /(?:[)\]>.,;:!'"]|%29|%5D|%3E|%22|%27)+$/i

/** Returns the cleaned pathname, or null when nothing needs stripping. */
export function stripTrailingJunk(pathname: string): string | null {
  if (!TRAILING_JUNK.test(pathname)) return null
  const cleaned = pathname.replace(TRAILING_JUNK, '') || '/'
  return cleaned === pathname ? null : cleaned
}
