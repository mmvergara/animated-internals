import { COURSES, UPCOMING } from "@/lib/courses"
import { SITE } from "@/lib/site"

export const dynamic = "force-static"

/** A plain-text index of the Courses for language models. */
export function GET() {
  const body = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "Each Course is its own site: a series of Lessons, each a series of Steps, where a tilted Stage animates what happens inside and a code panel shows the code that runs in that Step.",
    "",
    "## Courses",
    "",
    ...COURSES.map((c) => `- [${c.title}](${c.url}): ${c.summary}`),
    "",
    ...(UPCOMING.length > 0
      ? ["## Coming soon", "", ...UPCOMING.map((title) => `- ${title}`), ""]
      : []),
  ].join("\n")
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  })
}
