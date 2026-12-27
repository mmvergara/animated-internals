import type { NextConfig } from "next"

import { COURSES } from "./lib/courses"

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
    // Screenshots show at 300-560px wide, so three widths cover every tile up to 2x; each extra width is another billed transformation.
    deviceSizes: [640, 828, 1200],
    imageSizes: [],
    // Each Course's own site serves its screenshots uncached. A retaken one gets a new `shotVersion`, so resized copies can stay a month.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    remotePatterns: COURSES.map((course) => {
      const { protocol, hostname } = new URL(course.url)
      return { protocol: protocol.slice(0, -1) as "https", hostname, pathname: "/screens/**" }
    }),
  },
}

export default nextConfig
