/**
 * PostHog project API key. It is a public key, designed to ship in the
 * browser bundle. Leave it empty to keep analytics off.
 */
const POSTHOG_KEY = "phc_WlctfMDQK7dMsAKR2p3iLbtkqMF1JP0eLvoHXkhWeS"

// The tracker loads in its own chunk so it never delays the page becoming usable.
// Visits from a local machine are development and testing, not real traffic.
const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(
  window.location.hostname
)

if (POSTHOG_KEY && !isLocal) {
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
    })
    .catch(() => {
      // A tracker failure must never break the page.
    })
}
