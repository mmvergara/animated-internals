import { XMark } from "@/components/shell/x-link"
import { COURSES } from "@/lib/courses"
import { SITE } from "@/lib/site"
import { CourseGrid } from "@/components/home/course-grid"
import { Reels } from "@/components/home/reels"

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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <main id="content">
        <Reels />
        <div className="mx-auto max-w-6xl px-5 pt-16 pb-24 lg:pt-24">
          <CourseGrid />
        </div>
      </main>
      <Footer />
    </div>
  )
}
