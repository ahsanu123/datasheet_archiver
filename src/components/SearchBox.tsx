import { type FormEvent, useState } from 'react'
import { useLocation, useSearch } from 'wouter'
import { buildSearchPath, getSearchParam } from '../util/url/index.ts'

/** A search input bound to the `?query=` URL parameter, as used on the home route. */
export function SearchBox() {
  const search = useSearch()
  const [, navigate] = useLocation()
  const [value, setValue] = useState(() => getSearchParam(search, 'query'))

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    navigate(buildSearchPath('/', search, 'query', value))
  }

  return (
    <form onSubmit={handleSubmit} role="search">
      <input
        type="search"
        name="query"
        placeholder="Search components…"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  )
}
