import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { GitHubLink } from "@/components/shell/github-link"
import { LogoMark } from "@/components/shell/logo"
import { ThemeToggle } from "@/components/shell/theme-toggle"
import { XLink, XMark } from "@/components/shell/x-link"
import { COURSES, UPCOMING, type Course } from "@/lib/courses"
import { SITE } from "@/lib/site"

function hostOf(url: string): string {
  return new URL(url).host
}

function Shot({ course, sizes }: { course: Course; sizes: string }) {
  return (
    <>
      <Image
        src={course.shot.light}
        alt={course.shot.alt}
        placeholder="blur"
        sizes={sizes}
        className="block size-full object-cover object-left-top dark:hidden"
      />
      <Image
        src={course.shot.dark}
        alt={course.shot.alt}
        placeholder="blur"
        sizes={sizes}
        className="hidden size-full object-cover object-left-top dark:block"
      />
    </>
  )
}

/** The hero: each live course's Lesson as a panel on a tilted floor, like the courses' own Stage. */
function StageHero() {
  return (
    <div
      className="stage-scene relative mx-auto aspect-[4/3] w-full max-w-[620px]"
      aria-label="Live courses"
    >
      <div className="stage-floor absolute inset-[8%]">
        {COURSES.map((course, i) => (
          <a
            key={course.slug}
            href={course.url}
            target="_blank"
            rel="noreferrer"
            style={{ ["--i" as string]: i }}
            className="stage-panel group absolute block w-[64%] overflow-hidden rounded-lg border border-edge-strong bg-surface shadow-soft"
          >
            <div className="aspect-[16/10]">
              <Shot course={course} sizes="480px" />
            </div>
            <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-md bg-ink px-2.5 py-1.5 text-sm font-bold text-paper">
              {course.title}
              <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

function CourseRow({ course }: { course: Course }) {
  return (
    <li className="border-b border-edge">
      <a
        href={course.url}
        target="_blank"
        rel="noreferrer"
        className="group grid items-center gap-x-8 gap-y-4 py-8 md:grid-cols-[1fr_280px]"
      >
        <div>
          <h3 className="flex items-center gap-3 text-3xl display sm:text-5xl">
            {course.title}
            <ArrowUpRightIcon
              className="size-6 shrink-0 text-ink-3 transition-[translate,color] duration-240 ease-ui group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary-ink sm:size-8"
              aria-hidden="true"
            />
          </h3>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-pretty text-ink-2">
            {course.summary}
          </p>
          <p className="mt-4 flex flex-wrap gap-x-4 font-mono text-xs text-ink-3">
            <span>{course.modules.length} Modules</span>
            <span>{hostOf(course.url)}</span>
          </p>
        </div>
        <div className="aspect-[16/10] overflow-hidden rounded-md border border-edge-strong transition-[translate,box-shadow] duration-240 ease-ui group-hover:-translate-y-1 group-hover:shadow-soft">
          <Shot course={course} sizes="280px" />
        </div>
      </a>
    </li>
  )
}

function UpcomingRow({ title }: { title: string }) {
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-dashed border-edge-strong py-5">
      <h3 className="text-2xl display text-ink-3 sm:text-3xl">{title}</h3>
      <span className="text-[13px] font-semibold text-ink-3">Coming soon</span>
    </li>
  )
}

function Footer() {
  return (
    <footer className="border-t border-edge">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-end gap-4 px-5 py-8 text-sm text-ink-3">
        <div className="flex items-center gap-4">
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Animated Internals on GitHub"
            title="Animated Internals on GitHub"
            className="hover:text-ink"
          >
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="size-4 fill-current"
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </a>
          <a
            href={SITE.x}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-ink"
          >
            <XMark className="size-3.5" />
            Designed by {SITE.xHandle}
          </a>
        </div>
      </div>
    </footer>
  )
}

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  author: { "@type": "Person", name: "mmvergara", url: "https://github.com/mmvergara" },
  hasPart: COURSES.map((course) => ({
    "@type": "Course",
    name: course.title,
    description: course.summary,
    url: course.url,
    provider: { "@type": "Person", name: "mmvergara", url: "https://github.com/mmvergara" },
  })),
}

export default function Home() {
  return (
    <div className="min-h-dvh">
      <a
        href="#content"
        className="sr-only rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
      >
        Skip to Content
      </a>
      <header className="border-b border-edge">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2.5 rounded-sm">
            <LogoMark />
            <span className="font-extrabold tracking-tight">{SITE.name}</span>
          </Link>
          <div className="flex items-center gap-2">
            <XLink />
            <GitHubLink />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <main id="content" className="mx-auto max-w-6xl px-5 pb-24">
        <section className="grid items-center gap-10 pt-14 pb-16 lg:grid-cols-[1fr_1.1fr] lg:pt-20 lg:pb-24">
          <div>
            <h1 className="text-5xl display leading-[1.05] text-balance sm:text-[4.25rem]">
              See how technology works{" "}
              <mark className="rounded-[6px] bg-primary box-decoration-clone px-1.5 text-primary-foreground">
                inside
              </mark>
              .
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-pretty text-ink-2">
              Each Course follows one technology from the code you write to what
              happens underneath, one animated Step at a time, with the code
              beside every Step.
            </p>
            <a
              href="#courses"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-bold text-paper transition-transform duration-120 ease-ui active:scale-[0.97]"
            >
              Browse the Courses
              <ArrowDownIcon className="size-4" aria-hidden="true" />
            </a>
          </div>
          <StageHero />
        </section>

        <section
          id="courses"
          aria-labelledby="courses-heading"
          className="scroll-mt-6"
        >
          <h2
            id="courses-heading"
            className="border-b-2 border-ink pb-3 text-sm font-bold"
          >
            Courses
          </h2>
          <ol>
            {COURSES.map((course) => (
              <CourseRow key={course.slug} course={course} />
            ))}
          </ol>
          <ol className="mt-2">
            {UPCOMING.map((title) => (
              <UpcomingRow key={title} title={title} />
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </div>
  )
}
