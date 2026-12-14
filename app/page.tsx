import { ArrowUpRightIcon, ChevronDownIcon } from "lucide-react"
import Link from "next/link"

import { GitHubLink } from "@/components/shell/github-link"
import { LogoMark } from "@/components/shell/logo"
import { ThemeToggle } from "@/components/shell/theme-toggle"
import { XLink, XMark } from "@/components/shell/x-link"
import { COURSES, UPCOMING, type Course } from "@/lib/courses"
import { SITE } from "@/lib/site"
import { Mark, Shot } from "@/components/home/course-media"
import { Hero } from "@/components/home/hero"

function hostOf(url: string): string {
  return new URL(url).host
}

function CourseRow({ course }: { course: Course }) {
  return (
    <li className="border-b border-edge">
      <details className="course-row group/row">
        <summary className="flex cursor-pointer list-none items-center gap-3 py-4 [&::-webkit-details-marker]:hidden">
          <Mark slug={course.slug} className="size-7 shrink-0 sm:size-8" />
          <h3 className="min-w-0 flex-1 truncate text-2xl display sm:text-3xl">
            {course.title}
          </h3>
          <span className="hidden text-[13px] font-semibold text-ink-3 sm:inline">
            <span className="group-open/row:hidden">View details</span>
            <span className="hidden group-open/row:inline">Hide details</span>
          </span>
          <ChevronDownIcon
            className="size-5 shrink-0 text-ink-3 transition-transform duration-240 ease-ui group-open/row:rotate-180"
            aria-hidden="true"
          />
          <a
            href={course.url}
            target="_blank"
            rel="noreferrer"
            className="ml-1 inline-flex shrink-0 items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-[13px] font-bold text-primary-foreground transition-opacity duration-240 ease-ui hover:opacity-85"
          >
            Open
            <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
          </a>
        </summary>
        <div className="grid gap-x-8 gap-y-4 pb-6 lg:grid-cols-[1fr_576px]">
          <div>
            <p className="max-w-[62ch] text-[15px] leading-relaxed text-pretty text-ink-2">
              {course.summary}
            </p>
            <p className="mt-4 flex flex-wrap gap-x-4 font-mono text-xs text-ink-3">
              <span>{course.modules.length} Modules</span>
              <span>{hostOf(course.url)}</span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {(["home", "lesson"] as const).map((screen) => (
              <a
                key={screen}
                href={course.url}
                target="_blank"
                rel="noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="block aspect-[16/10] overflow-hidden rounded-md border border-edge-strong transition-shadow duration-240 ease-ui hover:shadow-soft"
              >
                <Shot
                  course={course}
                  screen={screen}
                  sizes="(min-width: 1024px) 280px, 45vw"
                />
              </a>
            ))}
          </div>
        </div>
      </details>
    </li>
  )
}

function UpcomingRow({ title }: { title: string }) {
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-dashed border-edge-strong py-4">
      <h3 className="text-xl display text-ink-3 sm:text-2xl">{title}</h3>
      <span className="text-[13px] font-semibold text-ink-3">Coming soon</span>
    </li>
  )
}

function Footer() {
  return (
    <footer className="border-t border-edge">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-5 py-8 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed">
          These Courses are simplified for educational purposes and may contain
          inaccuracies. Please do not rely on them as a definitive source.
        </p>
        <div className="flex flex-col items-start gap-2">
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-ink"
          >
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="size-3.5 fill-current"
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            Animated Internals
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
  author: {
    "@type": "Person",
    name: "mmvergara",
    url: "https://github.com/mmvergara",
  },
  hasPart: COURSES.map((course) => ({
    "@type": "Course",
    name: course.title,
    description: course.summary,
    url: course.url,
    provider: {
      "@type": "Person",
      name: "mmvergara",
      url: "https://github.com/mmvergara",
    },
  })),
}

export default function Home() {
  return (
    <div className="min-h-dvh overflow-x-clip">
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
        <Hero courses={COURSES} />

        <section
          id="courses"
          aria-labelledby="courses-heading"
          className="scroll-mt-6 pt-14 lg:pt-20"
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
          {UPCOMING.length > 0 && (
            <ol className="mt-2">
              {UPCOMING.map((title) => (
                <UpcomingRow key={title} title={title} />
              ))}
            </ol>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}
