'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import QuizCard from '@/components/QuizCard'
import ProgressBar from '@/components/ProgressBar'

import { staticQuestions } from '@/lib/staticQuestions'

export default function QuizPage() {
  const router = useRouter()

  const [answers, setAnswers] = useState<any[]>(([]))

  const [currentId, setCurrentId] =
    useState('start')

  const [aiQuestion, setAiQuestion] =
    useState<any>(null)

  const [questionNumber, setQuestionNumber] =
    useState(1)

  const [loading, setLoading] =
    useState(false)

  const currentQuestion =
    currentId !== 'AI_PHASE'
      ? staticQuestions[
          currentId as keyof typeof staticQuestions
        ]
      : aiQuestion

  // ============================================
  // FETCH AI QUESTION
  // ============================================

  const fetchAIQuestion = async (
    updatedAnswers: any[],
    nextQuestionNumber: number
  ) => {
    try {
      const res = await fetch(
        '/api/generate-question',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            answers: updatedAnswers,
            questionCount:
              nextQuestionNumber,
          }),
        }
      )

      const data = await res.json()

      // ============================================
      // DUPLICATE PROTECTION
      // ============================================

      const alreadyAsked =
        updatedAnswers.some(
          (item) =>
            item.question
              .trim()
              .toLowerCase() ===
            data.question
              .trim()
              .toLowerCase()
        )

      // If duplicate → try again once
      if (alreadyAsked) {
        const retryRes = await fetch(
          '/api/generate-question',
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json',
            },

            body: JSON.stringify({
              answers: updatedAnswers,
              questionCount:
                nextQuestionNumber,
            }),
          }
        )

        const retryData =
          await retryRes.json()

        return retryData
      }

      return data
    } catch (error) {
      console.log(error)

      return {
        question:
          'What area of your business needs the most improvement?',

        options: [
          'Marketing',
          'Automation',
          'Cloud',
          'Analytics',
        ],
      }
    }
  }

  // ============================================
  // HANDLE OPTION SELECT
  // ============================================

  const handleSelect = async (
    answer: string
  ) => {
    const updatedAnswers = [
      ...answers,
      {
        question:
          currentQuestion.question,

        answer,
      },
    ]

    setAnswers(updatedAnswers)

    // ============================================
    // STATIC FLOW
    // ============================================

    if (
      currentId !== 'AI_PHASE'
    ) {
      const selectedOption =
        currentQuestion.options.find(
          (o: any) =>
            o.label === answer
        )

      // ============================================
      // SWITCH TO AI QUESTIONS
      // ============================================

      if (
        selectedOption.next ===
        'AI_PHASE'
      ) {
        setLoading(true)

        const data =
          await fetchAIQuestion(
            updatedAnswers,
            4
          )

        setAiQuestion(data)

        setCurrentId('AI_PHASE')

        setQuestionNumber(4)

        setLoading(false)

        return
      }

      // ============================================
      // CONTINUE STATIC FLOW
      // ============================================

      setCurrentId(
        selectedOption.next
      )

      setQuestionNumber(
        questionNumber + 1
      )

      return
    }

    // ============================================
    // QUIZ COMPLETE
    // ============================================

    if (questionNumber >= 10) {
      localStorage.setItem(
        'quizAnswers',
        JSON.stringify(updatedAnswers)
      )

      router.push('/results')

      return
    }

    // ============================================
    // AI FLOW
    // ============================================

    setLoading(true)

    const nextQuestionNumber =
      questionNumber + 1

    const data =
      await fetchAIQuestion(
        updatedAnswers,
        nextQuestionNumber
      )

    setAiQuestion(data)

    setQuestionNumber(
      nextQuestionNumber
    )

    setLoading(false)
  }

  // ============================================
  // PROGRESS
  // ============================================

  const progress =
    (questionNumber / 10) * 100

  // ============================================
  // LOADING SAFETY
  // ============================================

  if (!currentQuestion && !loading) {
    return (
      <main className="min-h-screen flex items-center justify-center text-white">
        Loading question...
      </main>
    )
  }

  // ============================================
  // UI
  // ============================================

  return (
    <main
      className="
        min-h-screen
        flex
        flex-col
        items-center
        justify-center
        px-6
        py-20
      "
    >
      {/* PROGRESS BAR */}

      <div className="w-full max-w-2xl mb-8">
        <ProgressBar
          progress={progress}
        />
      </div>

      {/* QUESTION COUNTER */}

      <div className="mb-6 text-gray-400">
        Question {questionNumber} / 10
      </div>

      {/* LOADING */}

      {loading ? (
        <div
          className="
            glass-card
            rounded-3xl
            p-10
            text-center
            max-w-xl
            w-full
          "
        >
          <div
            className="
              w-14
              h-14
              border-4
              border-cyan-400
              border-t-transparent
              rounded-full
              animate-spin
              mx-auto
            "
          />

          <h2 className="mt-6 text-2xl font-bold">
            AI is generating
            your next question...
          </h2>

          <p className="mt-3 text-gray-400">
            Analyzing your business
            profile and adapting
            the assessment.
          </p>
        </div>
      ) : (
        <QuizCard
          question={
            currentQuestion.question
          }
          options={currentQuestion.options.map(
            (o: any) =>
              typeof o === 'string'
                ? o
                : o.label
          )}
          onSelect={handleSelect}
        />
      )}
    </main>
  )
}