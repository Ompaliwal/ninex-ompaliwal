'use client'

import { useEffect, useState } from 'react'

import Link from 'next/link'

import LoadingScreen from '@/components/LoadingScreen'
import RecommendationCard from '@/components/RecommendationCard'
import Navbar from '@/components/Navbar'

export default function ResultsPage() {

  const [data, setData] =
    useState<any>(null)

  // ============================================
  // FETCH AI ANALYSIS
  // ============================================

  useEffect(() => {

    const fetchData = async () => {

      const answers =
        JSON.parse(
          localStorage.getItem(
            'quizAnswers'
          ) || '[]'
        )

      const res = await fetch(
        '/api/analyze',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            answers,
          }),
        }
      )

      const json =
        await res.json()

      setData(json)
    }

    fetchData()

  }, [])

  // ============================================
  // LOADING
  // ============================================

  if (!data)
    return <LoadingScreen />

  return (
    <main
      className="
        min-h-screen

        bg-[#050816]

        text-white
      "
    >
      <Navbar/>

      {/* ============================================
          NAVBAR
      ============================================ */}



      {/* ============================================
          CONTENT
      ============================================ */}

      <section
        className="
          px-6
          py-20 mt-10
        "
      >

        <div
          className="
            max-w-6xl
            mx-auto
          "
        >

          {/* HEADING */}
          <h1
            className="
              text-5xl
              md:text-6xl

              font-black

              tracking-tight

              mb-6
            "
          >
            <span
              className="
                bg-gradient-to-r
                from-purple-500
                to-cyan-400

                bg-clip-text
                text-transparent
              "
            >
              AI Business
            </span>

            {' '}Analysis
          </h1>

          {/* SUMMARY */}
          <p
            className="
              max-w-4xl

              text-lg
              leading-relaxed

              text-gray-300

              mb-14
            "
          >
            {data.summary}
          </p>

          {/* RECOMMENDATIONS */}
          <div
            className="
              grid

              md:grid-cols-3

              gap-6

              items-stretch
            "
          >
            {data.recommendations.map(
              (item: any) => (
                <RecommendationCard
                  key={item.name}

                  name={item.name}

                  reason={item.reason}

                  score={item.score}
                />
              )
            )}
          </div>

          {/* HOME BUTTON */}
          <div
            className="
              mt-16

              flex
              justify-center
            "
          >

            <Link
              href="/"
              className="
                rounded-2xl

                border
                border-white/10

                bg-white/[0.05]

                px-8
                py-4

                text-sm
                font-semibold

                transition-all
                duration-300

                hover:bg-white/[0.08]
                hover:scale-105
              "
            >
              Back To Homepage
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}