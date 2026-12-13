import type { NextConfig } from "next"

import { COURSES } from "./lib/courses"

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
    // Lesson screenshots come from each Course's own site, which serves them uncached; keep resized copies a week.
    minimumCacheTTL: 60 * 60 * 24 * 7,
    remotePatterns: COURSES.map((course) => {
      const { protocol, hostname } = new URL(course.url)
      return { protocol: protocol.slice(0, -1) as "https", hostname, pathname: "/screens/**" }
    }),
  },
}

export default nextConfig
