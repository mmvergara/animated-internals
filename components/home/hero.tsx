import { ArrowDownIcon } from "lucide-react"

import type { Course } from "@/lib/courses"

import { Mark, Shot } from "./course-media"
import { StageVideo } from "./stage-video"

const LEDE =
  "Each Course follows one technology from the code you write to what happens underneath, one animated Step at a time, with the code beside every Step."

/** Statement beside vertical reels of every Course, drifting in alternate directions. */
export function Hero({ courses }: { courses: Course[] }) {
  const count = courses.length > 6 ? 3 : 2
  const cols = Array.from({ length: count }, (_, c) =>
    courses.filter((_, i) => i % count === c)
  )
  return (
    <section className="pt-14 lg:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <h1 className="isolate text-5xl display leading-[1.05] text-balance sm:text-[4.25rem]">
            See how technology works{" "}
            <mark className="relative bg-transparent px-1.5 text-primary-foreground before:absolute before:inset-x-0 before:top-[0.14em] before:bottom-0 before:-z-10 before:rounded-[6px] before:bg-primary">
              inside
            </mark>
            .
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-pretty text-ink-2">
            {LEDE}
          </p>
          <a
            href="#courses"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold underline decoration-primary decoration-2 underline-offset-4 hover:decoration-ink"
          >
            All {courses.length} Courses
            <ArrowDownIcon className="size-4" aria-hidden="true" />
          </a>
        </div>
        <div
          className="columns-mask grid h-[480px] gap-3 overflow-hidden"
          style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
        >
          {cols.map((col, c) => (
            <div
              key={c}
              className={`flex flex-col ${c % 2 ? "column-down" : "column-up"}`}
              style={{ animationDuration: `${col.length * 8}s` }}
            >
              {[false, true].map((copy) =>
                col.map((course) => (
                  <a
                    key={`${course.slug}-${copy}`}
                    href={course.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-hidden={copy || undefined}
                    tabIndex={copy ? -1 : undefined}
                    className="block pb-3"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-edge-strong bg-surface">
                      <Shot course={course} sizes="(min-width: 1024px) 300px, 45vw" />
                      {course.stageVideo && <StageVideo src={`${course.url}/screens/stage.mp4`} />}
                    </div>
                    <span className="mt-1.5 flex items-center gap-1.5 text-[11px] font-bold">
                      <Mark slug={course.slug} className="size-3.5 shrink-0" />
                      <span className="truncate">{course.title}</span>
                    </span>
                  </a>
                ))
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
