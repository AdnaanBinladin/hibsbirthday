"use client"

import { useEffect, useState } from "react"
import { Heart } from "lucide-react"

interface FloatingHeart {
  id: number
  x: number
  size: number
  duration: number
  delay: number
  opacity: number
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([])

  useEffect(() => {
    setHearts(
      Array.from({ length: 15 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 16 + 10,
        duration: Math.random() * 12 + 8,
        delay: Math.random() * 8,
        opacity: Math.random() * 0.3 + 0.1,
      }))
    )
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute"
          style={{
            left: `${h.x}%`,
            bottom: `-${h.size}px`,
            animation: `floatUp ${h.duration}s ease-in ${h.delay}s infinite`,
            opacity: h.opacity,
          }}
        >
          <Heart
            size={h.size}
            className="fill-pink-400/60 text-pink-300/40"
            style={{
              filter: `blur(${h.size > 18 ? 1 : 0}px)`,
              animation: `heartSway ${h.duration * 0.5}s ease-in-out infinite`,
            }}
          />
        </div>
      ))}
      <style jsx>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-110vh);
            opacity: 0;
          }
        }
        @keyframes heartSway {
          0%,
          100% {
            transform: translateX(0) rotate(0deg);
          }
          25% {
            transform: translateX(15px) rotate(5deg);
          }
          75% {
            transform: translateX(-15px) rotate(-5deg);
          }
        }
      `}</style>
    </div>
  )
}
