/**
 * Makes the small Stage clips the home page plays: `node scripts/make-clips.mjs [slug...]`.
 * Dozens of tiles play at once, so each Course's full clip (960x600, 60fps) is scaled to
 * 640x400 at 30fps, which costs under a quarter of the decoding. Needs ffmpeg.
 * Run it when a Course is added or its Stage clip changes.
 */
import { execFile } from "node:child_process"
import { mkdir } from "node:fs/promises"
import { promisify } from "node:util"

import { COURSES } from "../lib/courses.ts"

const run = promisify(execFile)
const only = process.argv.slice(2)
const queue = COURSES.filter(
  (c) => c.stageVideo && (!only.length || only.includes(c.slug))
)

async function worker() {
  for (let course; (course = queue.shift());) {
    const dir = `public/courses/${course.slug}`
    await mkdir(dir, { recursive: true })
    // Frequent keyframes keep the random start point cheap to seek to.
    await run("ffmpeg", [
      ..."-v error -y -i".split(" "),
      `${course.url}/screens/stage.mp4`,
      ..."-an -vf fps=30,scale=640:400:flags=lanczos -c:v libx264 -preset slow -crf 25 -g 30 -pix_fmt yuv420p -threads 2 -movflags +faststart".split(
        " "
      ),
      `${dir}/stage.mp4`,
    ])
    console.log(course.slug)
  }
}

await Promise.all(Array.from({ length: 4 }, worker))
