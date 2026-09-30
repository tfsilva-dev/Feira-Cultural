export type GermanWord = {
  word: string
  translation: string
  example?: string
}

export const germanWords: GermanWord[] = [
  { word: 'Hallo', translation: 'Olá' },
  { word: 'Guten Tag', translation: 'Bom dia / Boa tarde' },
  { word: 'Danke', translation: 'Obrigado / obrigada' },
  { word: 'Bitte', translation: 'Por favor / de nada' },
  { word: 'Auf Wiedersehen', translation: 'Até logo' },
]
