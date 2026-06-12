import { Send, Bot, User } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Привет! Я AI-ассистент FoodRadar. Пиши запросы в свободной форме: "Собери корзину на неделю для семьи из 4 человек до 6000 рублей"' },
  ])
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    setMessages(prev => [...prev, { role: 'user', content: input }])
    setInput('')

    // Mock AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Нашёл 15 вариантов. Лучшее предложение: молоко 3.2% Пятёрочка — 89.9 ₽ (скидка 10%)'
      }])
    }, 1000)
  }

  return (
    <div className="container mx-auto py-8 max-w-4xl flex flex-col h-[80vh]">
      <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Bot className="w-6 h-6 text-primary" />
        AI-ассистент покупателя
      </h1>

      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
          >
            {msg.role === 'assistant' && <Bot className="w-8 h-8 text-primary flex-shrink-0" />}
            <div className={`p-4 rounded-2xl max-w-md ${
              msg.role === 'user' ? 'bg-primary text-white' : 'bg-card border border-border'
            }`}>
              {msg.content}
            </div>
            {msg.role === 'user' && <User className="w-8 h-8 flex-shrink-0" />}
          </motion.div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Напишите запрос..."
          className="w-full pl-6 pr-14 py-4 rounded-2xl bg-card border-2 border-border focus:border-primary"
        />
        <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-primary rounded-lg">
          <Send className="w-5 h-5 text-white" />
        </button>
      </form>
    </div>
  )
}
