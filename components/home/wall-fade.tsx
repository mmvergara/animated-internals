"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

/** Longest the wall stays hidden waiting for screenshots; a slow Course site never blocks it. */
const MAX_WAIT_MS = 1500

/** Fades the wall in once its first-screen screenshots have loaded, or after a short cap. */
export function WallFade({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const imgs = [
      ...(ref.current?.querySelectorAll<HTMLImageElement>("img[data-first]") ??
        []),
    ].filter((img) => img.offsetParent !== null)
    const show = () => setReady(true)
    const timer = setTimeout(show, MAX_WAIT_MS)
    Promise.all(imgs.map((img) => img.decode().catch(() => {}))).then(() => {
      clearTimeout(timer)
      show()
    })
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-opacity duration-700",
        ready ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {children}
    </div>
  )
}
