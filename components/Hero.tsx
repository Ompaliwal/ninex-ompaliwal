'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

import {
  Brain,
  BarChart3,
  Globe,
} from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20 mt-10 text-center">

      {/* LEFT GLOW */}
      <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] rounded-full bg-purple-600/20 blur-[140px]" />

      {/* RIGHT GLOW */}
      <div className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] rounded-full bg-cyan-500/20 blur-[140px]" />

      {/* GRID */}
      <div className="absolute inset-0 grid-background opacity-40" />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-5xl w-full"
      >

        {/* BADGE */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-8">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

          <span className="text-sm text-gray-300">
            AI Powered Business Intelligence
          </span>
        </div>

        {/* HEADING */}
        <h1 className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight">
          Discover The Best

          <span className="gradient-text">
            {' '}Google Solutions{' '}
          </span>

          For Your Business
        </h1>

        {/* DESCRIPTION */}
        <p className="mt-8 text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
          AI powered business intelligence quiz that recommends
          the perfect Google ecosystem tools for your company
          growth, automation, marketing, and scalability.
        </p>

        {/* BUTTONS */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">

          {/* PRIMARY BUTTON */}
          <Link
            href="/quiz"
            className="inline-flex items-center justify-center px-12 py-5 rounded-full text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-500 shadow-[0_10px_40px_rgba(124,58,237,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_50px_rgba(124,58,237,0.55)]"
          >
            Start AI Assessment
          </Link>

          {/* SECONDARY BUTTON */}
          <button
            onClick={() => {
              const section =
                document.getElementById(
                  'stats'
                )

              section?.scrollIntoView({
                behavior: 'smooth',
              })
            }}
            className="inline-flex items-center justify-center px-10 py-5 rounded-full text-lg font-medium text-white border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:bg-white/10"
          >
            View Insights
          </button>

        </div>

        {/* STATS */}
        <div id="stats" className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* CARD 1 */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-7 transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.06]">

            {/* HEADER */}
            <div className="flex items-center gap-4">

              {/* ICON */}
              <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-500/10">
                <Brain className="w-5 h-5 text-purple-400" />
              </div>

              {/* TEXT */}
              <div className="leading-tight">
                <h3 className="text-3xl font-bold gradient-text">
                  10+
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Adaptive Questions
                </p>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="mt-5 text-gray-400 leading-relaxed">
              AI generated questions personalized based on user responses.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-7 transition-all duration-300 hover:border-cyan-500/30 hover:bg-white/[0.06]">

            {/* HEADER */}
            <div className="flex items-center gap-4">

              {/* ICON */}
              <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-2xl bg-cyan-500/10">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
              </div>

              {/* TEXT */}
              <div className="leading-tight">
                <h3 className="text-3xl font-bold gradient-text">
                  High
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  AI Accuracy
                </p>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="mt-5 text-gray-400 leading-relaxed">
              Intelligent recommendations powered by business-focused AI analysis.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-7 transition-all duration-300 hover:border-pink-500/30 hover:bg-white/[0.06]">

            {/* HEADER */}
            <div className="flex items-center gap-4">

              {/* ICON */}
              <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-2xl bg-pink-500/10">
                <Globe className="w-5 h-5 text-pink-400" />
              </div>

              {/* TEXT */}
              <div className="leading-tight">
                <h3 className="text-3xl font-bold gradient-text">
                  Google
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Ecosystem Solutions
                </p>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="mt-5 text-gray-400 leading-relaxed">
              Discover cloud, AI, analytics, and automation solutions.
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  )
}