import Link from 'next/link'

export default function Navbar() {
  return (
    <nav
      className="
        fixed
        top-0
        left-0
        right-0

        z-50

        border-b
        border-white/10

        bg-[#050816]/70

        backdrop-blur-xl
      "
    >

      <div
        className="
          mx-auto

          flex
          items-center
          justify-between

          max-w-7xl

          px-6
          py-5
        "
      >

        {/* LOGO */}
        <Link
          href="/"
          className="
            text-2xl
            font-bold

            text-white
          "
        >
          Google AI Advisor
        </Link>

        {/* RIGHT */}
        <Link
          href="/quiz"
          className="
            rounded-full

            bg-gradient-to-r
            from-purple-600
            to-cyan-500

            px-5
            py-2.5

            text-sm
            font-semibold

            text-white

            transition-transform
            duration-300

            hover:scale-105
          "
        >
          AI Powered
        </Link>
      </div>
    </nav>
  )
}