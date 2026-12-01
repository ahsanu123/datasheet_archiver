import { Link } from 'wouter'
import type { ComponentMeta } from '../model/index.ts'

interface ComponentListProps {
  components: ComponentMeta[]
}

/** Renders a list of component search results/cards. */
export function ComponentList({ components }: ComponentListProps) {
  if (components.length === 0) {
    return <p>No components found.</p>
  }

  return (
    <ul>
      {components.map((component) => (
        <li key={component.id}>
          <Link href={`/component/${component.id}`}>{component.title}</Link>
          <p>{component.description}</p>
          <small>
            {component.category} · {component.group}
          </small>
        </li>
      ))}
    </ul>
  )
}
