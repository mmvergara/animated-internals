import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

/** A drawn X mark: two crossing strokes, one heavy and one hairline. */
export function XMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={cn("size-4", className)}
    >
      <path d="M3 2.5h2.6l7.4 11H10.4z" fill="currentColor" />
      <path
        d="M13 2.5 3 13.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

/** Icon link to the author's X profile. */
export function XLink({ className }: { className?: string }) {
  return (
    <a
      href={SITE.x}
      target="_blank"
      rel="noreferrer"
      aria-label={`${SITE.xHandle} on X`}
      title={`${SITE.xHandle} on X`}
      className={cn(
        "grid size-9 place-items-center rounded-md border border-edge bg-surface text-ink-2 transition-colors duration-120 ease-ui hover:bg-surface-2 hover:text-ink",
        className
      )}
    >
      <XMark />
    </a>
  )
}
