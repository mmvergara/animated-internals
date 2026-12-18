"use client"

import { useEffect, useRef } from "react"

const WIDTH = 640
const HEIGHT = 400

type Player = { video: HTMLVideoElement; tiles: Set<HTMLCanvasElement> }

const players = new Map<string, Player>()

function paint(video: HTMLVideoElement, tile: HTMLCanvasElement) {
  tile.getContext("2d", { alpha: false })?.drawImage(video, 0, 0, WIDTH, HEIGHT)
  tile.style.opacity = "1"
}

function getPlayer(slug: string, take: number): Player {
  const key = `${slug}:${take}`
  const existing = players.get(key)
  if (existing) return existing

  const video = document.createElement("video")
  video.muted = true
  video.loop = true
  video.playsInline = true
  video.preload = "none"
  video.src = `/courses/${slug}/stage.mp4`
  // Takes of the same clip would otherwise play in lockstep.
  video.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(video.duration))
      video.currentTime = Math.random() * video.duration
  })

  const player: Player = { video, tiles: new Set() }
  const onFrame = () => {
    player.tiles.forEach((tile) => paint(video, tile))
    video.requestVideoFrameCallback(onFrame)
  }
  video.requestVideoFrameCallback(onFrame)
  players.set(key, player)
  return player
}

function join(player: Player, tile: HTMLCanvasElement) {
  if (player.tiles.has(tile)) return
  tile.width = WIDTH
  tile.height = HEIGHT
  player.tiles.add(tile)
  if (player.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA)
    paint(player.video, tile)
  // play() rejects when autoplay is blocked or the file is missing; the screenshot stays.
  player.video.play().catch(() => {})
}

function leave(player: Player, tile: HTMLCanvasElement) {
  if (!player.tiles.delete(tile)) return
  // An empty canvas holds no pixel memory.
  tile.width = 0
  tile.style.opacity = "0"
  if (!player.tiles.size) player.video.pause()
}

/**
 * A looping Stage clip laid over a Course's screenshot. It stays invisible until its first
 * frame, so the screenshot shows while it loads and if the file is unavailable.
 *
 * Dozens of tiles show at once, so tiles with the same clip and `take` share one video and
 * each paints its frames to a canvas: far fewer decoders and video layers than a video per
 * tile. Only tiles on screen are painted, and a video with none is paused.
 */
export function StageVideo({
  slug,
  take = 0,
  playMargin,
}: {
  slug: string
  /** Tiles with different takes play the clip from different moments. */
  take?: number
  /** Insets the viewport area in which the clip plays, e.g. to skip tiles faded out behind text. */
  playMargin?: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const tile = ref.current
    if (!tile) return
    const player = getPlayer(slug, take)
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[entries.length - 1].isIntersecting) join(player, tile)
        else leave(player, tile)
      },
      { rootMargin: playMargin }
    )
    observer.observe(tile)
    return () => {
      observer.disconnect()
      leave(player, tile)
    }
  }, [slug, take, playMargin])

  return (
    <canvas
      ref={ref}
      width={0}
      height={0}
      aria-hidden="true"
      className="absolute inset-0 size-full opacity-0"
    />
  )
}
