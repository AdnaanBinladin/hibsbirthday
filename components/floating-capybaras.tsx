"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface Capybara {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
  flip: boolean
  bobDuration: number
}

function randomPosition() {
  return {
    x: Math.random() * 80 + 5,
    y: Math.random() * 75 + 5,
  }
}

function createCapybara(id: number): Capybara {
  const position = randomPosition()

  return {
    id,
    x: position.x,
    y: position.y,
    size: Math.random() * 40 + 50,
    duration: Math.random() * 4 + 6,
    delay: Math.random() * 4,
    flip: Math.random() > 0.5,
    bobDuration: Math.random() * 2 + 3,
  }
}

export function FloatingCapybaras() {
  const [capybaras, setCapybaras] = useState<Capybara[]>([])

  useEffect(() => {
    const initialCapybaras = Array.from({ length: 6 }, (_, i) => createCapybara(i))
    setCapybaras(initialCapybaras)

    const timers = initialCapybaras.map((capybara) => {
      let timeoutId = 0

      const move = () => {
        setCapybaras((current) =>
          current.map((item) => {
            if (item.id !== capybara.id) return item

            const next = randomPosition()
            return {
              ...item,
              x: next.x,
              y: next.y,
              flip: next.x < item.x,
            }
          })
        )

        timeoutId = window.setTimeout(move, capybara.duration * 1000)
      }

      timeoutId = window.setTimeout(move, capybara.delay * 1000)

      return () => window.clearTimeout(timeoutId)
    })

    return () => {
      timers.forEach((clearTimer) => clearTimer())
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {capybaras.map((c) => (
        <div
          key={c.id}
          className="absolute"
          style={{
            left: `${c.x}%`,
            top: `${c.y}%`,
            width: `${c.size}px`,
            height: `${c.size}px`,
            transform: "translate(-50%, -50%)",
            transitionProperty: "left, top",
            transitionDuration: `${c.duration}s`,
            transitionTimingFunction: "linear",
          }}
        >
          <div style={{ transform: c.flip ? "scaleX(-1)" : "none" }}>
            <Image
              src="/images/capybara.jpg"
              alt=""
              width={c.size}
              height={c.size}
              className="rounded-full object-cover drop-shadow-lg"
              style={{
                animation: `capyBob ${c.bobDuration}s ease-in-out infinite`,
              }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes capyBob {
          0%,
          100% {
            transform: translateY(0) rotate(-3deg);
          }
          50% {
            transform: translateY(-12px) rotate(3deg);
          }
        }
      `}</style>
    </div>
  )
}
