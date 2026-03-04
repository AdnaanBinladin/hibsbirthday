"use client"

import { useEffect, useState } from "react"
import { Heart } from "lucide-react"
import { FloatingCapybaras } from "./floating-capybaras"
import { FloatingHearts } from "./floating-hearts"
import { Sparkles } from "./sparkles"

const fullHeading = "Happy Birthday Hibah, My Sweetheart"

export function SceneBirthday() {
  const [displayText, setDisplayText] = useState("")
  const [showContent, setShowContent] = useState(false)
  const [typingDone, setTypingDone] = useState(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i < fullHeading.length) {
        setDisplayText(fullHeading.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
        setTypingDone(true)
        setTimeout(() => setShowContent(true), 500)
      }
    }, 70)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <FloatingCapybaras />
      <FloatingHearts />
      <Sparkles />

      <div className="relative z-30 flex min-h-dvh flex-col items-center justify-center px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-4 min-h-[3em] font-serif text-3xl font-bold leading-relaxed text-pink-100 drop-shadow-[0_0_20px_rgba(255,150,200,0.5)] md:text-5xl lg:text-6xl">
            {displayText}
            {!typingDone && (
              <span className="ml-1 inline-block animate-pulse text-pink-300">|</span>
            )}
            {typingDone && (
              <span className="ml-2 inline-block animate-bounce"> </span>
            )}
          </h1>

          <div
            className={`mt-12 transition-all delay-500 duration-1000 ${
              showContent ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="flex items-center justify-center gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className="inline-block text-pink-400"
                  style={{
                    animation: `heartBeat 1.5s ease-in-out ${i * 0.2}s infinite`,
                  }}
                >
                  <Heart className="h-6 w-6 fill-pink-400 md:h-8 md:w-8" aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes heartBeat {
          0%,
          100% {
            transform: scale(1);
          }
          15% {
            transform: scale(1.3);
          }
          30% {
            transform: scale(1);
          }
          45% {
            transform: scale(1.15);
          }
        }
      `}</style>
    </>
  )
}
