"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import Image from "next/image"
import { StarField } from "@/components/star-field"
import { FloatingParticles } from "@/components/floating-particles"
import { MusicToggle } from "@/components/music-toggle"
import { SceneLanding } from "@/components/scene-landing"
import { SceneMeme } from "@/components/scene-meme"
import { SceneBirthday } from "@/components/scene-birthday"

type Scene = "landing" | "meme" | "birthday"

const sceneTracks: Record<Scene, string> = {
  landing: "/audio/suzume.mp3",
  meme: "/audio/meme.mp3",
  birthday: "/audio/birthday.mp3",
}

export default function BirthdayPage() {
  const [scene, setScene] = useState<Scene>("landing")
  const [transitioning, setTransitioning] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    audioRef.current = new Audio(sceneTracks.landing)
    audioRef.current.loop = true
    audioRef.current.volume = 0.3

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!audioRef.current) return

    const nextTrack = sceneTracks[scene]
    const wasPlaying = !audioRef.current.paused

    if (audioRef.current.src.endsWith(nextTrack)) return

    audioRef.current.src = nextTrack
    audioRef.current.load()

    if (wasPlaying) {
      audioRef.current.play().catch(() => {})
    }
  }, [scene])

  const toggleMusic = useCallback(() => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {})
    }
    setIsPlaying(!isPlaying)
  }, [isPlaying])

  const startMusicIfNeeded = useCallback(() => {
    if (!isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {})
      setIsPlaying(true)
    }
  }, [isPlaying])

  const transitionTo = useCallback(
    (next: Scene) => {
      startMusicIfNeeded()
      setTransitioning(true)
      setTimeout(() => {
        setScene(next)
        setTransitioning(false)
      }, 600)
    },
    [startMusicIfNeeded]
  )

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }
    window.addEventListener("mousemove", handleMove)
    return () => window.removeEventListener("mousemove", handleMove)
  }, [])

  const bgImage = scene === "landing" || scene === "birthday"
    ? "/images/anime-sky.jpg"
    : "/images/anime-sky-dark.jpg"

  return (
    <main className="relative min-h-dvh overflow-hidden">
      {/* Parallax Sky Background */}
      <div
        className="fixed inset-0 z-0 transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px) scale(1.1)`,
        }}
      >
        <Image
          src={bgImage}
          alt=""
          fill
          className="object-cover transition-opacity duration-700"
          priority
          quality={90}
        />
        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/40 via-transparent to-indigo-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-pink-950/20 via-transparent to-transparent" />
      </div>


      {/* Animated layers */}
      <StarField />
      <FloatingParticles />

      {/* Music toggle */}
      <MusicToggle isPlaying={isPlaying} onToggle={toggleMusic} />

      {/* Scene content with transitions */}
      <div
        className={`transition-opacity duration-600 ${
          transitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        {scene === "landing" && (
          <SceneLanding onContinue={() => transitionTo("meme")} />
        )}
        {scene === "meme" && (
          <SceneMeme onContinue={() => transitionTo("birthday")} />
        )}
        {scene === "birthday" && <SceneBirthday />}
      </div>
    </main>
  )
}
