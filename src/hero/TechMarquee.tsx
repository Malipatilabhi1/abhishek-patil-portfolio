import { siNodedotjs, siReact, siThreedotjs, siTypescript, siVite } from 'simple-icons'
import { BrandIcon } from '../icons'

const stack = [
  { name: 'React', icon: siReact },
  { name: 'TypeScript', icon: siTypescript },
  { name: 'Vite', icon: siVite },
  { name: 'Node.js', icon: siNodedotjs },
  { name: 'Three.js', icon: siThreedotjs },
] as const

function Items({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="marquee-group" aria-label={duplicate ? undefined : 'Tech stack'} aria-hidden={duplicate || undefined}>
      {stack.map(({ name, icon }) => (
        <li key={name} className="tech-chip">
          <BrandIcon icon={icon} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Infinite CSS marquee that always runs (it only stops while the tab is hidden).
 * Collapses to a static wrapped list when the visitor's system asks for reduced motion.
 */
export function TechMarquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        <Items />
        <Items duplicate />
      </div>
    </div>
  )
}
