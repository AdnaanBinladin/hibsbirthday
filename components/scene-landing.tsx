"use client"

import { useEffect, useState } from "react"

interface SceneLandingProps {
  onContinue: () => void
}

export function SceneLanding({ onContinue }: SceneLandingProps) {
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative z-30 flex min-h-dvh items-center justify-center">
      <div
        className={`transition-all duration-1000 ${
          showButton ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <button
          onClick={onContinue}
          className="group relative overflow-hidden rounded-full border border-pink-400/30 bg-pink-950/20 px-10 py-5 font-serif text-xl font-bold tracking-wide text-pink-100 backdrop-blur-lg transition-all duration-500 hover:scale-105 hover:border-pink-300/50 hover:bg-pink-900/30 hover:shadow-[0_0_40px_rgba(255,100,150,0.3)] md:text-2xl"
          aria-label="Continue to birthday surprise"
        >
          <span className="relative z-10">{"Continue Birthday Girl"}</span>
          <span className="absolute inset-0 animate-pulse rounded-full bg-pink-400/10" />
          <span className="absolute -inset-1 -z-10 animate-pulse rounded-full bg-gradient-to-r from-pink-500/20 via-transparent to-pink-500/20 blur-xl" />
        </button>
      </div>
    </div>
  )
}
