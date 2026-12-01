import { useEffect, useState } from 'react'
import { useSearch } from 'wouter'
import { allComponents, groups, searchComponents } from '../db/index.ts'
import { getSearchParam } from '../util/url/index.ts'
import { ComponentList } from './ComponentList.tsx'
import { SearchBox } from './SearchBox.tsx'
import type { ComponentMeta } from '../model/index.ts'

/** Landing page: search box + either search results or the full component catalog grouped by category. */
export function HomePage() {
  const search = useSearch()
  const query = getSearchParam(search, 'query')
  const [results, setResults] = useState<ComponentMeta[] | null>(null)

  useEffect(() => {
    if (!query) {
      setResults(null)
      return
    }
    let cancelled = false
    searchComponents(query).then((hits) => {
      if (!cancelled) setResults(hits)
    })
    return () => {
      cancelled = true
    }
  }, [query])

  return (
    <div>
      <h1>Datasheet Archiver</h1>
      <SearchBox />
      {query ? (
        <section>
          <h2>Results for "{query}"</h2>
          <ComponentList components={results ?? []} />
        </section>
      ) : (
        groups.map((group) => (
          <section key={group.id}>
            <h2>{group.name}</h2>
            <p>{group.description}</p>
            <ComponentList components={allComponents.filter((c) => c.group === group.id)} />
          </section>
        ))
      )}
    </div>
  )
}
