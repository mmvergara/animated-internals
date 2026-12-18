"use client"

import { ArrowUpRightIcon } from "lucide-react"

import { Mark, Shot } from "@/components/home/course-media"
import { StageVideo } from "@/components/home/stage-video"
import type { Course } from "@/lib/courses"
import { cn } from "@/lib/utils"

/** A Course's Lesson screenshot with its looping Stage clip laid over it. */
function Media({
  course,
  sizes,
  className,
  screen,
  eager,
  take,
  playMargin,
}: {
  course: Course
  sizes: string
  className?: string
  screen?: "lesson" | "home"
  eager?: boolean
  playMargin?: string
  /** Tiles with different takes play the clip from different moments. */
  take?: number
}) {
  return (
    <div className={cn("relative overflow-hidden bg-surface", className)}>
      <Shot course={course} sizes={sizes} screen={screen} eager={eager} />
      {course.stageVideo && (
        <StageVideo
          key={course.slug}
          slug={course.slug}
          take={take}
          playMargin={playMargin}
        />
      )}
    </div>
  )
}

/** A Course tile: its Stage playing, then its Mark and title. */
export function Card({
  course,
  sizes,
  className,
  mediaClassName,
  hidden,
  eager,
  take,
  playMargin,
}: {
  course: Course
  sizes: string
  className?: string
  mediaClassName?: string
  hidden?: boolean
  eager?: boolean
  /** Insets the viewport area in which the clip plays, as an IntersectionObserver `rootMargin`. */
  playMargin?: string
  /** Tiles with different takes play the clip from different moments. */
  take?: number
}) {
  return (
    <a
      href={course.url}
      target="_blank"
      rel="noreferrer"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={cn(
        "group block rounded-lg border border-edge-strong bg-surface p-1.5 shadow-soft transition-[transform,box-shadow] duration-300 ease-ui hover:-translate-y-1",
        className
      )}
    >
      <Media
        course={course}
        sizes={sizes}
        eager={eager}
        take={take}
        playMargin={playMargin}
        className={cn("aspect-[16/10] rounded-md", mediaClassName)}
      />
      <span className="flex items-center gap-1.5 px-1 pt-1.5 pb-0.5 text-[13px] font-bold">
        <Mark slug={course.slug} className="size-4 shrink-0" />
        <span className="truncate">{course.title}</span>
        <ArrowUpRightIcon
          className="ml-auto size-3.5 shrink-0 text-ink-3 transition-colors group-hover:text-ink"
          aria-hidden="true"
        />
      </span>
    </a>
  )
}

export function Lede({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "text-lg leading-relaxed text-pretty text-ink-2",
        className
      )}
    >
      Each Course follows one technology from the code you write to what happens
      underneath, one animated Step at a time, with the code beside every Step.
    </p>
  )
}
