"use client"

import { useEffect, useRef, useState } from "react"

/**
 * A looping Stage clip laid over a Course's screenshot. It stays invisible until it
 * plays, so the screenshot shows while it loads and if the file is unavailable.
 * It downloads and plays only while on screen.
 */
export function StageVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => {
      // play() rejects when autoplay is blocked or the file is missing; the screenshot stays.
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onLoadedMetadata={(e) => {
        // Copies of the same clip would otherwise play in lockstep.
        const v = e.currentTarget
        if (Number.isFinite(v.duration)) v.currentTime = Math.random() * v.duration
      }}
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 size-full object-cover ${playing ? "opacity-100" : "opacity-0"}`}
    />
  )
}
