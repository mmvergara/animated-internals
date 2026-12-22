import { Hero } from "@/components/home/hero"
import { COURSES } from "@/lib/courses"

import { WallFade } from "@/components/home/wall-fade"
import { KeepInFrame } from "@/components/home/keep-in-frame"
import { Card, Lede } from "@/components/home/reel-card"
import { Brand, Controls } from "@/components/home/brand"

const COLS = 6
const STEP = Math.floor(COURSES.length / COLS)
const order = [...COURSES].sort(() => Math.random() - 0.5)
/** Columns start spaced evenly through a shuffled order, so the first screen repeats no Course side by side. */
const columns = Array.from({ length: COLS }, (_, c) => [
  ...order.slice(c * STEP),
  ...order.slice(0, c * STEP),
])

/**
 * Each column starts above the section, so its top edge never scrolls into view. Columns
 * further right start lower, following the wall's tilt.
 */
const columnTop = (c: number) => -1800 + c * 90

/** Six reels of Stages scroll up and down on a tilted wall behind the headline. */
export function Reels() {
  return (
    <>
      <section className="relative hidden h-dvh min-h-[680px] overflow-hidden border-b-2 border-primary lg:block">
        <WallFade className="absolute inset-0">
          <KeepInFrame className="absolute inset-0 [perspective:1600px]">
            <div className="absolute top-[-30%] left-[36%] flex w-[1900px] origin-[950px_3650px] [transform:rotateX(30deg)_rotateZ(-14deg)] items-start gap-5 [transform-style:preserve-3d]">
              {columns.map((col, c) => (
                <div
                  key={c}
                  className="relative w-[340px] shrink-0 [transform-style:preserve-3d] hover:z-20"
                  style={{ top: columnTop(c) }}
                >
                  <div
                    className={`flex flex-col gap-4 [transform-style:preserve-3d] ${c % 2 ? "column-down" : "column-up"}`}
                    style={{ animationDuration: `${70 + c * 8}s` }}
                  >
                    {[false, true].map((copy) =>
                      col.map((course, i) => (
                        <Card
                          key={`${course.slug}${copy}`}
                          course={course}
                          sizes="560px"
                          hidden={copy || c > 0}
                          eager={!copy && i >= 6 && i < 9}
                          take={c % 2}
                          playMargin="0px 0px 0px -30%"
                          className="relative hover:z-10 hover:[transform:translateZ(260px)_rotateZ(14deg)_rotateX(-30deg)_translate(var(--dx,0px),var(--dy,0px))_scale(1.35)] focus-visible:[transform:translateZ(260px)_rotateZ(14deg)_rotateX(-30deg)_translate(var(--dx,0px),var(--dy,0px))_scale(1.35)]"
                        />
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          </KeepInFrame>
        </WallFade>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-paper from-25% via-paper/40 via-40% to-transparent to-65%" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[45%]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Brand className="pointer-events-auto" />
          <Controls className="pointer-events-auto rounded-full bg-paper p-1" />
        </div>
        <div className="pointer-events-none relative mx-auto flex h-full max-w-6xl items-center px-5">
          <div className="pointer-events-auto max-w-lg">
            <h1 className="text-6xl display leading-[1.02]">
              See how technology works inside.
            </h1>
            <Lede className="mt-6" />
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-6 lg:hidden">
        <div className="mb-8 flex items-center justify-between">
          <Brand />
          <Controls />
        </div>
        <Hero courses={COURSES} />
      </div>
    </>
  )
}
