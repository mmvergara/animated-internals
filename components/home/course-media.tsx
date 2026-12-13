import Image from "next/image"

import type { Course } from "@/lib/courses"

export function Mark({ slug, className }: { slug: string; className: string }) {
  return (
    <>
      <Image src={`/courses/${slug}/icon.svg`} alt="" width={16} height={16} className={`${className} dark:hidden`} />
      <Image src={`/courses/${slug}/icon-dark.svg`} alt="" width={16} height={16} className={`${className} hidden dark:block`} />
    </>
  )
}

type Screen = "lesson" | "home"

/** Served by each Course's own site at `/screens/{lesson,home}-{light,dark}.png`; the image optimizer caches the resized copies. */
function shotUrl(course: Course, screen: Screen, theme: "light" | "dark") {
  return `${course.url}/screens/${screen}-${theme}.png`
}

export function Shot({ course, sizes, screen = "lesson" }: { course: Course; sizes: string; screen?: Screen }) {
  const props = { width: 2880, height: 1800, quality: 90, sizes }
  const alt = screen === "lesson" ? course.shotAlt : `The ${course.title} home page`
  return (
    <>
      <Image src={shotUrl(course, screen, "light")} alt={alt} {...props} className="block size-full object-cover object-left-top dark:hidden" />
      <Image src={shotUrl(course, screen, "dark")} alt={alt} {...props} className="hidden size-full object-cover object-left-top dark:block" />
    </>
  )
}
