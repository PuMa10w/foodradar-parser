import { Mic, MicOff } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'

export function VoiceSearch({ onResult }: { onResult: (text: string) => void }) {
  const [isListening, setIsListening] = useState(false)
  const [recognition, setRecognition] = useState<any>(null)

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) return

    const rec = new SpeechRecognition()
    rec.lang = 'ru-RU'
    rec.interimResults = false
    rec.maxAlternatives = 1

    rec.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      onResult(transcript)
    }

    rec.onend = () => setIsListening(false)
    
    setRecognition(rec)
    rec.start()
    setIsListening(true)
  }

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={isListening ? recognition?.stop : startListening}
      className={`p-3 rounded-xl transition ${
        isListening ? 'bg-red-500 text-white' : 'bg-primary/10 text-primary hover:bg-primary/20'
      }`}
      aria-label="Голосовой поиск"
    >
      {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
    </motion.button>
  )
}
