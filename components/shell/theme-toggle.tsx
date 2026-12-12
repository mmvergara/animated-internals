"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect } from "react"

import { cn } from "@/lib/utils"

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()

  // The browser chrome follows the page background of the chosen theme.
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        "content",
        resolvedTheme === "dark" ? "#1a1917" : "#f6f3ec"
      )
  }, [resolvedTheme])

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle Dark Mode"
      title="Toggle Dark Mode"
      className={cn(
        "grid size-9 place-items-center rounded-md border border-edge bg-surface text-ink-2 transition-colors duration-120 ease-ui hover:bg-surface-2 hover:text-ink",
        className
      )}
    >
      <SunIcon className="size-4 dark:hidden" aria-hidden="true" />
      <MoonIcon className="hidden size-4 dark:block" aria-hidden="true" />
    </button>
  )
}
