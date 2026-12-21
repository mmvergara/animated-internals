/**
 * PostHog project API key. It is a public key, designed to ship in the
 * browser bundle. Leave it empty to keep analytics off.
 */
const POSTHOG_KEY = "phc_WlctfMDQK7dMsAKR2p3iLbtkqMF1JP0eLvoHXkhWeS"

// Visits from a local machine are development and testing, not real traffic.
const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(
  window.location.hostname
)

/** Names the outbound link a reader clicked, or null for any other link. */
function outboundEvent(url: URL): string | null {
  if (url.hostname === window.location.hostname) {
    return null
  }
  if (/^(www\.)?(x|twitter)\.com$/.test(url.hostname)) {
    return url.pathname.toLowerCase().startsWith("/mmvergara19")
      ? "x_link_clicked"
      : null
  }
  if (url.hostname === "github.com") {
    return url.pathname.startsWith("/mmvergara/animated-internals")
      ? "github_link_clicked"
      : null
  }
  if (url.hostname === "animated-internals.vercel.app") {
    return "showcase_link_clicked"
  }
  // Any other site on the hosting platform is a sibling Course card.
  return url.hostname.endsWith(".vercel.app")
    ? "more_courses_link_clicked"
    : null
}

if (POSTHOG_KEY && !isLocal) {
  // Analytics is not needed for the first paint, so its bundle loads after
  // hydration instead of holding up the app.
  import("posthog-js")
    .then(({ default: posthog }) => {
      posthog.init(POSTHOG_KEY, {
        api_host: "https://us.i.posthog.com",
        defaults: "2025-05-24",
        person_profiles: "identified_only",
      })

      // Record the site's hostname on every event, so one PostHog project can
      // separate traffic from each domain that reports to it.
      posthog.register({ app: window.location.hostname })

      // One delegated listener covers every outbound link on the site.
      document.addEventListener(
        "click",
        (event) => {
          const link = (event.target as Element | null)?.closest?.("a[href]")
          if (!link) {
            return
          }
          try {
            const url = new URL((link as HTMLAnchorElement).href)
            const name = outboundEvent(url)
            if (name) {
              posthog.capture(name, { href: url.href })
            }
          } catch {
            // An unparsable link is simply not tracked.
          }
        },
        true
      )
    })
    .catch(() => {
      // A tracker failure must never break the page.
    })
}
