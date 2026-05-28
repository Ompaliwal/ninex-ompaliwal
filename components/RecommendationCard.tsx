'use client'

import Link from 'next/link'

interface Props {
  name: string
  reason: string
  score: string
}

export default function RecommendationCard({
  name,
  reason,
  score,
}: Props) {

  // ============================================
  // HANDLE EXPLORE BUTTON
  // ============================================

  const handleExplore = () => {

    const searchQuery =
      encodeURIComponent(name)

    const googleSearchUrl =
      `https://www.google.com/search?q=${searchQuery}`

    window.open(
      googleSearchUrl,
      '_blank'
    )
  }

  return (
    <div
      className="
        h-full

        flex
        flex-col
        justify-between

        rounded-3xl

        border
        border-white/10

        bg-white/[0.04]

        backdrop-blur-xl

        p-6

        transition-all
        duration-300

        hover:border-cyan-400/30
        hover:bg-white/[0.06]
      "
    >

      {/* TOP */}
      <div>

        <div
          className="
            flex
            items-start
            justify-between

            gap-4
          "
        >

          {/* LEFT */}
          <div className="flex-1">

            {/* BADGE */}
            <div
              className="
                inline-flex
                items-center
                gap-2

                rounded-full

                bg-cyan-400/10

                px-3
                py-1

                text-xs
                font-medium

                text-cyan-300

                mb-4
              "
            >
              <div
                className="
                  h-2
                  w-2

                  rounded-full

                  bg-cyan-400
                "
              />

              AI Recommended
            </div>

            {/* TITLE */}
            <h2
              className="
                text-2xl
                font-bold

                min-h-[64px]
              "
            >
              {name}
            </h2>
          </div>

          {/* SCORE */}
          <div
            className="
              rounded-2xl

              bg-white/[0.05]

              px-4
              py-3

              text-center

              min-w-[85px]
            "
          >
            <p
              className="
                text-2xl
                font-bold

                text-cyan-400
              "
            >
              {score}
            </p>

            <p
              className="
                text-[10px]

                uppercase

                tracking-wider

                text-gray-500
              "
            >
              Match
            </p>
          </div>
        </div>

        {/* DESCRIPTION */}
        <p
          className="
            mt-5

            text-sm
            leading-relaxed

            text-gray-300

            min-h-[90px]
          "
        >
          {reason}
        </p>
      </div>

      {/* FOOTER */}
      <div
        className="
          mt-6

          flex
          items-center
          justify-between
        "
      >

        {/* LEFT */}
        <div
          className="
            text-sm
            text-gray-400
          "
        >
          High compatibility
        </div>

        {/* BUTTONS */}
        <div className="flex items-center gap-3">

          {/* HOME BUTTON */}
          

          {/* EXPLORE BUTTON */}
          <button
            type="button"
            onClick={handleExplore}
            className="
              rounded-xl

              bg-gradient-to-r
              from-purple-600
              to-cyan-500

              px-5
              py-2.5

              text-sm
              font-semibold

              transition-transform
              duration-300

              hover:scale-105
            "
          >
            Explore
          </button>
        </div>
      </div>
    </div>
  )
}