import Link from "next/link"

import { GitHubLink } from "@/components/shell/github-link"
import { LogoMark } from "@/components/shell/logo"
import { ThemeToggle } from "@/components/shell/theme-toggle"
import { XLink } from "@/components/shell/x-link"
import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Brand({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5 rounded-sm", className)}
    >
      <LogoMark />
      <span className="font-extrabold tracking-tight">{SITE.name}</span>
    </Link>
  )
}

export function Controls({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <XLink />
      <GitHubLink />
      <ThemeToggle />
    </div>
  )
}
