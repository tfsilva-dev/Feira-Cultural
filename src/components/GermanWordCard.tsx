import { useEffect, useState } from 'react'
import type { GermanWord } from '../data/germanWords'

type GermanWordCardProps = {
  word: GermanWord
}

export function GermanWordCard({ word }: GermanWordCardProps) {
  const supportsSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [speechMessage, setSpeechMessage] = useState('')

  useEffect(() => {
    if (!supportsSpeech) return

    const updateVoices = () => setVoices(window.speechSynthesis.getVoices())
    updateVoices()
    window.speechSynthesis.addEventListener('voiceschanged', updateVoices)

    return () => window.speechSynthesis.removeEventListener('voiceschanged', updateVoices)
  }, [supportsSpeech])

  const handleSpeak = () => {
    if (!supportsSpeech) return

    const utterance = new SpeechSynthesisUtterance(word.word)
    utterance.lang = 'de-DE'
    utterance.rate = 0.9
    const availableVoices = window.speechSynthesis.getVoices()
    const germanVoice =
      availableVoices.find((voice) => voice.lang.toLowerCase() === 'de-de') ??
      availableVoices.find((voice) => voice.lang.toLowerCase().startsWith('de')) ??
      voices.find((voice) => voice.lang.toLowerCase() === 'de-de') ??
      voices.find((voice) => voice.lang.toLowerCase().startsWith('de'))
    const fallbackVoice = availableVoices.find((voice) => voice.default) ?? voices.find((voice) => voice.default)

    if (germanVoice) {
      utterance.voice = germanVoice
      setSpeechMessage('')
    } else {
      if (fallbackVoice) utterance.voice = fallbackVoice
      setSpeechMessage('Voz alemã indisponível; tentando a voz padrão do dispositivo.')
    }

    utterance.onstart = () => {
      if (!germanVoice) setSpeechMessage('Voz alemã indisponível; usando a voz padrão do dispositivo.')
    }
    utterance.onend = () => setSpeechMessage('')
    utterance.onerror = () => {
      setSpeechMessage('O navegador não conseguiu reproduzir o áudio. Verifique se há uma voz instalada.')
    }

    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  return (
    <article className="word-card" lang="de">
      <div className="word-card__word">{word.word}</div>
      <p>{word.translation}</p>
      {supportsSpeech ? (
        <button type="button" className="secondary-button" onClick={handleSpeak}>
          Ouvir pronúncia de {word.word}
        </button>
      ) : null}
      {speechMessage ? <p role="status" aria-live="polite">{speechMessage}</p> : null}
    </article>
  )
}
