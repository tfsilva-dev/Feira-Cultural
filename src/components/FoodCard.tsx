import type { Food } from '../data/foods'

type FoodCardProps = {
  food: Food
}

export function FoodCard({ food }: FoodCardProps) {
  return (
    <article className="food-card">
      <div className="food-card__icon" aria-hidden="true">{food.emoji}</div>
      <div className="food-card__body">
        <h3>{food.name}</h3>
        <p>{food.description}</p>
        {food.availableAtFair ? (
          <span className="fair-badge">Você pode experimentar esta comida aqui na feira!</span>
        ) : null}
      </div>
    </article>
  )
}
