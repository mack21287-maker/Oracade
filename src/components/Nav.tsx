import { useMemo } from 'react'
import { useActiveSection } from '../hooks'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'companies', label: 'Companies' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const ids = useMemo(() => LINKS.map((l) => l.id), [])
  const active = useActiveSection(ids)

  return (
    <nav className="vnav" aria-label="Section navigation">
      {LINKS.map((l) => (
        <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  )
}
