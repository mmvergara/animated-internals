import { COURSES } from "@/lib/courses"
import { SITE } from "@/lib/site"

export const dynamic = "force-static"

/** The Course Catalog: every deployed Course, newest first, for other sites to list. */
export function GET() {
  const courses = COURSES.map((c) => ({
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    url: c.url,
    iconUrl: `${SITE.url}/courses/${c.slug}/icon.svg`,
    iconDarkUrl: `${SITE.url}/courses/${c.slug}/icon-dark.svg`,
  }))
  return Response.json(
    { courses },
    { headers: { "Access-Control-Allow-Origin": "*" } },
  )
}
