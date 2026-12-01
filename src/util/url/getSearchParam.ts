/** Reads a single query parameter's value out of a `location.search`-style string. */
export function getSearchParam(search: string, key: string): string {
  return new URLSearchParams(search).get(key) ?? ''
}
