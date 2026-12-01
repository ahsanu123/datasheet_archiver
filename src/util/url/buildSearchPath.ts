/**
 * Returns a new `?key=value` style path built from an existing search string
 * with `key` set (or removed, when `value` is empty).
 */
export function buildSearchPath(pathname: string, search: string, key: string, value: string): string {
  const params = new URLSearchParams(search)
  if (value.trim()) {
    params.set(key, value.trim())
  } else {
    params.delete(key)
  }
  const queryString = params.toString()
  return queryString ? `${pathname}?${queryString}` : pathname
}
