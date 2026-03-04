"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface SceneMemeProps {
  onContinue: () => void
}

export function SceneMeme({ onContinue }: SceneMemeProps) {
  const [showMeme, setShowMeme] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const memeTimer = setTimeout(() => setShowMeme(true), 300)
    const buttonTimer = setTimeout(() => setShowButton(true), 2500)
    return () => {
      clearTimeout(memeTimer)
      clearTimeout(buttonTimer)
    }
  }, [])

  return (
    <div className="relative z-30 flex min-h-dvh flex-col items-center justify-center gap-8 px-4">
      <div
        className={`transition-all duration-700 ${
          showMeme ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
      >
        <p className="mb-6 text-center font-serif text-2xl font-bold text-pink-100 drop-shadow-lg md:text-3xl">
          {"Look who is back"}
        </p>

        <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-pink-400/20 shadow-2xl shadow-pink-500/20">
          <Image
            src="/images/jerry.png"
            alt="Funny birthday meme"
            width={400}
            height={400}
            className="h-auto w-full"
            priority
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-pink-300/10" />
        </div>
      </div>

      <div
        className={`transition-all duration-1000 ${
          showButton ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <button
          onClick={onContinue}
          className="group relative overflow-hidden rounded-full border border-pink-400/30 bg-pink-950/20 px-8 py-4 font-serif text-lg font-bold text-pink-100 backdrop-blur-lg transition-all duration-500 hover:scale-105 hover:border-pink-300/50 hover:bg-pink-900/30 hover:shadow-[0_0_40px_rgba(255,100,150,0.3)] md:text-xl"
          aria-label="Continue to birthday page"
        >
          <span className="relative z-10">{"Alright... Click here"}</span>
          <span className="absolute inset-0 animate-pulse rounded-full bg-pink-400/10" />
        </button>
      </div>
    </div>
  )
}
