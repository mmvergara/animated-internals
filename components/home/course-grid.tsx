"use client"

import { ArrowUpRightIcon, SearchIcon } from "lucide-react"
import { useMemo, useState, type ReactNode } from "react"

import { Mark, Shot } from "@/components/home/course-media"
import { COURSES, type Course } from "@/lib/courses"
import { cn } from "@/lib/utils"

const TOPICS = ["AI", "Skills", "Web", "Systems"] as const
type Topic = (typeof TOPICS)[number]

const TOPIC: Record<string, Topic> = {
  "how-mongodb-works": "Systems",
  "how-redis-works": "Systems",
  "how-nginx-works": "Systems",
  "how-superpowers-works": "Skills",
  "how-mattpocock-skills-work": "Skills",
  "how-llms-work": "AI",
  "inside-ai-agents": "AI",
  "how-react-works": "Web",
  "how-event-loop-works": "Web",
  "how-pstack-works": "Skills",
  "how-git-works": "Systems",
  "how-containers-work": "Systems",
}

const topicOf = (c: Course) => TOPIC[c.slug] ?? "Systems"

function matches(c: Course, q: string) {
  const s = q.trim().toLowerCase()
  return !s || `${c.title} ${c.summary}`.toLowerCase().includes(s)
}

function useCourses() {
  const [query, setQuery] = useState("")
  const [topic, setTopic] = useState<Topic | null>(null)
  const list = useMemo(
    () =>
      COURSES.filter(
        (c) => matches(c, query) && (!topic || topicOf(c) === topic)
      ),
    [query, topic]
  )
  return { query, setQuery, topic, setTopic, list }
}

function Search({
  value,
  onChange,
  className,
  placeholder = "Search Courses",
  autoFocus,
}: {
  value: string
  onChange: (v: string) => void
  className?: string
  placeholder?: string
  autoFocus?: boolean
}) {
  return (
    <label
      className={cn(
        "flex items-center gap-2 rounded-md border border-edge-strong bg-surface px-3 text-sm focus-within:border-ink",
        className
      )}
    >
      <SearchIcon className="size-4 shrink-0 text-ink-3" aria-hidden="true" />
      <input
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search Courses"
        className="h-9 w-full min-w-0 bg-transparent outline-none placeholder:text-ink-3"
      />
    </label>
  )
}

function Topics({
  topic,
  setTopic,
  className,
}: {
  topic: Topic | null
  setTopic: (t: Topic | null) => void
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {[null, ...TOPICS].map((t) => (
        <button
          key={t ?? "all"}
          type="button"
          onClick={() => setTopic(t)}
          aria-pressed={topic === t}
          className={cn(
            "rounded-full border px-3 py-1 text-[13px] font-semibold transition-colors duration-200",
            topic === t
              ? "border-ink bg-ink text-paper"
              : "border-edge-strong text-ink-2 hover:border-ink"
          )}
        >
          {t ?? "All"}
        </button>
      ))}
    </div>
  )
}

function Empty({ show }: { show: boolean }) {
  if (!show) return null
  return <p className="py-10 text-sm text-ink-3">No Course matches that.</p>
}

function Heading({ children }: { children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
      <h2 className="text-3xl display sm:text-4xl">Courses</h2>
      {children}
    </div>
  )
}

const out = { target: "_blank", rel: "noreferrer" } as const

/** Plays the card's Stage clip while hovered and rewinds it on leave. */
function play(card: HTMLElement, on: boolean) {
  const video = card.querySelector("video")
  if (!video) return
  if (on) {
    // play() rejects when the clip is missing; the screenshot stays.
    video.play().catch(() => {})
  } else {
    video.pause()
    video.currentTime = 0
  }
}

/** 7. Screenshot cards in a grid with topic tabs; a numbered index on phones. */
export function CourseGrid() {
  const { query, setQuery, topic, setTopic, list } = useCourses()
  return (
    <section id="courses" className="scroll-mt-6">
      <Heading />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink pt-4">
        <Topics topic={topic} setTopic={setTopic} />
        <Search value={query} onChange={setQuery} className="w-full sm:w-60" />
      </div>
      <ol className="mt-4 sm:hidden">
        {list.map((c) => (
          <li key={c.slug} className="border-b border-edge">
            <a href={c.url} {...out} className="flex items-center gap-3 py-3.5">
              <span className="w-6 font-mono text-xs text-ink-3 tabular-nums">
                {String(COURSES.indexOf(c) + 1).padStart(2, "0")}
              </span>
              <Mark slug={c.slug} className="size-6 shrink-0" />
              <span className="flex-1 truncate text-lg font-bold">
                {c.title}
              </span>
              <ArrowUpRightIcon className="size-4 text-ink-3" />
            </a>
          </li>
        ))}
      </ol>
      <ul className="mt-6 hidden gap-x-5 gap-y-7 sm:grid sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <li key={c.slug}>
            <a
              href={c.url}
              {...out}
              className="group block"
              onMouseEnter={(e) => play(e.currentTarget, true)}
              onMouseLeave={(e) => play(e.currentTarget, false)}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-edge-strong bg-surface transition-shadow duration-200 group-hover:shadow-soft">
                <Shot
                  course={c}
                  screen="home"
                  sizes="(min-width:1024px) 360px, 90vw"
                />
                {c.stageVideo && (
                  <video
                    src={`${c.url}/screens/stage.mp4`}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden="true"
                    className="absolute inset-0 size-full bg-surface object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                )}
              </div>
              <span className="mt-2.5 flex items-center gap-2 font-bold">
                <Mark slug={c.slug} className="size-5" />
                {c.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <Empty show={!list.length} />
    </section>
  )
}
