'use client'

import { motion } from 'framer-motion'

interface Props {
  question: string
  options: string[]
  onSelect: (value: string) => void
}

export default function QuizCard({
  question,
  options,
  onSelect,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-10 rounded-3xl max-w-2xl w-full"
    >
      <h2 className="text-3xl font-bold mb-8">{question}</h2>

      <div className="grid gap-4">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400 transition text-left"
          >
            {option}
          </button>
        ))}
      </div>
    </motion.div>
  )
}