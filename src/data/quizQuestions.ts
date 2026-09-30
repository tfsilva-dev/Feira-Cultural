export type QuizQuestion = {
  question: string
  options: string[]
  correctAnswer: string
  explanation: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    question: 'Como a Alemanha é chamada em alemão?',
    options: ['Germania', 'Deutschland', 'Germanland'],
    correctAnswer: 'Deutschland',
    explanation: 'Deutschland é o nome oficial do país em alemão.',
  },
  {
    question: 'Em qual cidade fica o Portão de Brandemburgo?',
    options: ['Berlim', 'Hamburgo', 'Munique'],
    correctAnswer: 'Berlim',
    explanation: 'O Portão de Brandemburgo fica em Berlim, a capital do país.',
  },
  {
    question: 'O que significa “Danke”?',
    options: ['Olá', 'Obrigado ou obrigada', 'Até logo'],
    correctAnswer: 'Obrigado ou obrigada',
    explanation: 'Danke é uma forma muito comum de agradecer em alemão.',
  },
  {
    question: 'Qual destas opções é uma comida associada à Alemanha?',
    options: ['Brezel', 'Sushi', 'Taco'],
    correctAnswer: 'Brezel',
    explanation: 'O brezel é um pão tradicional muito conhecido na Alemanha.',
  },
]
