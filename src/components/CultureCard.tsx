import type { CultureItem } from '../data/culture'

type CultureCardProps = {
  item: CultureItem
}

export function CultureCard({ item }: CultureCardProps) {
  return (
    <article className="culture-card">
      <div className="culture-card__icon" aria-hidden="true">
        {item.icon}
      </div>
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  )
}
