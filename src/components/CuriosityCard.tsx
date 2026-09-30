import { useState } from 'react'

import type { Curiosity } from '../data/curiosities'

type CuriosityCardProps = {
  curiosity: Curiosity
}

export function CuriosityCard({ curiosity }: CuriosityCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <article className="curiosity-card">
      <button
        type="button"
        className="curiosity-card__button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
      >
        <span>{curiosity.title}</span>
        <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen ? (
        <div className="curiosity-card__answer" aria-live="polite">
          {curiosity.answer}
        </div>
      ) : null}
    </article>
  )
}
