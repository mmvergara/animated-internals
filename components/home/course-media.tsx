import Image from "next/image"

import { FadeImage } from "@/components/home/fade-image"
import type { Course } from "@/lib/courses"

export function Mark({ slug, className }: { slug: string; className: string }) {
  return (
    <>
      <Image
        src={`/courses/${slug}/icon.svg`}
        alt=""
        width={16}
        height={16}
        className={`${className} dark:hidden`}
      />
      <Image
        src={`/courses/${slug}/icon-dark.svg`}
        alt=""
        width={16}
        height={16}
        className={`${className} hidden dark:block`}
      />
    </>
  )
}

type Screen = "lesson" | "home"

/**
 * Screenshot versions for Courses without their own `shotVersion`. Changing these makes the
 * image optimizer redo every Course's screenshots, which uses up the monthly transformation quota.
 */
const DEFAULT_VERSION = { home: 35, lesson: 1 }

/** Served by each Course's own site at `/screens/{lesson,home}-{light,dark}.png`; the image optimizer caches the resized copies. */
function shotUrl(course: Course, screen: Screen, theme: "light" | "dark") {
  const version = course.shotVersion?.[screen] ?? DEFAULT_VERSION[screen]
  return `${course.url}/screens/${screen}-${theme}.png?v=${version}`
}

export function Shot({
  course,
  sizes,
  screen = "lesson",
  eager,
}: {
  course: Course
  sizes: string
  screen?: Screen
  eager?: boolean
}) {
  const props = { width: 2880, height: 1800, quality: 90, sizes }
  const alt =
    screen === "lesson" ? course.shotAlt : `The ${course.title} home page`
  return (
    <>
      <FadeImage
        src={shotUrl(course, screen, "light")}
        alt={alt}
        {...props}
        {...(eager
          ? { loading: "eager", fetchPriority: "high", "data-first": "" }
          : {})}
        className="block size-full object-cover object-left-top dark:hidden"
      />
      <FadeImage
        src={shotUrl(course, screen, "dark")}
        alt={alt}
        {...props}
        className="hidden size-full object-cover object-left-top dark:block"
      />
    </>
  )
}
