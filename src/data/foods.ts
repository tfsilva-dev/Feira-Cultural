export type Food = {
  name: string
  description: string
  emoji: string
  availableAtFair?: boolean
}

export const foods: Food[] = [
  {
    name: 'Brezel',
    description: 'Pão assado em formato de laço, conhecido no Brasil também como pretzel.',
    emoji: '🥨',
  },
  {
    name: 'Bratwurst',
    description: 'Tipo tradicional de salsicha alemã, preparado de maneiras diferentes em várias regiões.',
    emoji: '🌭',
  },
  {
    name: 'Bolo Floresta Negra',
    description: 'Bolo de chocolate famoso por sua massa, creme e cerejas em camadas.',
    emoji: '🍒',
  },
  {
    name: 'Kartoffelsalat',
    description: 'Salada de batatas com versões diferentes em cada região do país.',
    emoji: '🥔',
  },
  {
    name: 'Käsespätzle',
    description: 'Massa servida com queijo, muito popular especialmente no sul da Alemanha.',
    emoji: '🧀',
  },
]
