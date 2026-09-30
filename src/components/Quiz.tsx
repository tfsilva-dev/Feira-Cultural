import { useMemo, useState } from 'react'

import type { QuizQuestion } from '../data/quizQuestions'

type QuizProps = {
  questions: QuizQuestion[]
}

export function Quiz({ questions }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  const currentQuestion = questions[currentIndex]
  const isLastQuestion = currentIndex === questions.length - 1

  const answeredCorrectly = useMemo(
    () => selectedAnswer === currentQuestion.correctAnswer,
    [currentQuestion, selectedAnswer],
  )

  const handleSelectAnswer = (option: string) => {
    if (selectedAnswer !== null) return

    setSelectedAnswer(option)
    if (option === currentQuestion.correctAnswer) {
      setScore((previous) => previous + 1)
    }
  }

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return

    if (isLastQuestion) {
      setIsCompleted(true)
      return
    }

    setCurrentIndex((previous) => previous + 1)
    setSelectedAnswer(null)
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setIsCompleted(false)
  }

  if (isCompleted) {
    return (
      <div className="quiz-result" aria-live="polite">
        <h3>Parabéns! Você concluiu sua viagem pela Alemanha 🇩🇪</h3>
        <p>
          {score} de {questions.length} respostas corretas
        </p>
        <button type="button" className="primary-button" onClick={handleRestart}>
          Tentar novamente
        </button>
      </div>
    )
  }

  return (
    <div className="quiz-card">
      <p className="quiz-progress">
        Pergunta {currentIndex + 1} de {questions.length}
      </p>
      <h3>{currentQuestion.question}</h3>

      <div className="quiz-options" role="radiogroup" aria-label={currentQuestion.question}>
        {currentQuestion.options.map((option) => {
          const isSelected = selectedAnswer === option
          const isCorrect = option === currentQuestion.correctAnswer
          const showState = selectedAnswer !== null

          const className = [
            'quiz-option',
            isSelected ? 'is-selected' : '',
            showState && isCorrect ? 'is-correct' : '',
            showState && isSelected && !isCorrect ? 'is-wrong' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <button
              key={option}
              type="button"
              className={className}
              onClick={() => handleSelectAnswer(option)}
              disabled={selectedAnswer !== null}
              aria-pressed={isSelected}
            >
              {option}
            </button>
          )
        })}
      </div>

      {selectedAnswer !== null ? (
        <div className="quiz-feedback" aria-live="polite">
          <p className={answeredCorrectly ? 'success' : 'error'}>
            {answeredCorrectly ? 'Correto! ' : 'Nem todos acertaram dessa vez. '} 
            {currentQuestion.explanation}
          </p>
          <button type="button" className="primary-button" onClick={handleNextQuestion}>
            {isLastQuestion ? 'Ver resultado' : 'Próxima pergunta'}
          </button>
        </div>
      ) : null}
    </div>
  )
}
