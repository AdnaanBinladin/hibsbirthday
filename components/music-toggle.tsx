"use client"

import { Volume2, VolumeX } from "lucide-react"

interface MusicToggleProps {
  isPlaying: boolean
  onToggle: () => void
}

export function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="fixed right-4 top-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-pink-400/20 bg-pink-950/30 text-pink-200 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-pink-900/40 hover:text-pink-100"
      aria-label={isPlaying ? "Mute music" : "Play music"}
    >
      {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
      {isPlaying && (
        <span className="absolute inset-0 animate-ping rounded-full border border-pink-400/20" />
      )}
    </button>
  )
}
