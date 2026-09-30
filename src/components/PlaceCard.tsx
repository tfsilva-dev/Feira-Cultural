import type { Place } from '../data/places'
import placeFallback from '../assets/hero-germany.svg'

type PlaceCardProps = {
  place: Place
}

export function PlaceCard({ place }: PlaceCardProps) {
  return (
    <article className="place-card">
      <img
        src={place.image}
        alt={place.alt}
        loading="lazy"
        width="600"
        height="420"
        onError={(event) => {
          event.currentTarget.onerror = null
          event.currentTarget.src = placeFallback
          event.currentTarget.alt = `Ilustração alternativa para ${place.name}.`
        }}
      />
      <div className="place-card__content">
        <div className="place-card__header">
          <h3>{place.name}</h3>
          <span>{place.location}</span>
        </div>
        <p>{place.description}</p>
        <p className="place-card__credit">
          Foto:{' '}
          <a href={place.imageCredit.source} target="_blank" rel="noreferrer">
            {place.imageCredit.author}
          </a>
          {' · '}
          <a href={place.imageCredit.licenseUrl} target="_blank" rel="noreferrer">
            {place.imageCredit.license}
          </a>
        </p>
      </div>
    </article>
  )
}
