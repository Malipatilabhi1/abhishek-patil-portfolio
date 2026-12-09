type TechChipsProps = {
  items: readonly string[]
  label?: string
}

export function TechChips({ items, label = 'Tech stack' }: TechChipsProps) {
  return (
    <ul className="chip-list" aria-label={label}>
      {items.map((item) => <li key={item} className="chip">{item}</li>)}
    </ul>
  )
}
