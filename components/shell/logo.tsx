import { cn } from "@/lib/utils"

/** The mark: a window whose screen holds a play button. Inverts with the theme. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 256 256"
      aria-hidden="true"
      className={cn("size-7 shrink-0", className)}
    >
      <rect x="24" y="24" width="208" height="208" rx="36" fill="var(--ink)" />
      <rect x="44" y="72" width="168" height="140" rx="16" fill="var(--paper)" />
      <polygon
        points="90,98 170,142 90,186"
        fill="var(--primary)"
        stroke="var(--primary)"
        strokeWidth="11.2"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="48" r="9" fill="var(--primary)" />
      <circle cx="80" cy="48" r="9" fill="var(--paper)" />
    </svg>
  )
}
