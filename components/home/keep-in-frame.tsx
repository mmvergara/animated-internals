"use client"

import { useRef, type ReactNode } from "react"

/** Screen pixels moved per card pixel of shift once the hovered card faces the viewer. */
const RATIO = 0.725
const MARGIN = 16
/** The headline column the enlarged card must stay clear of, as a share of the width. */
const TEXT_SHARE = 0.4

/** Slides a hovered card back inside the section once its enlarged view settles. */
export function KeepInFrame({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  function onOver(event: React.MouseEvent) {
    const card = (event.target as Element).closest("a")
    const frame = ref.current?.closest("section")
    if (!card || !frame || card.dataset.framed) return
    card.dataset.framed = "1"

    function fit(e?: TransitionEvent) {
      if (!card || !frame || (e && e.propertyName !== "transform")) return
      if (!card.matches(":hover")) return
      const r = card.getBoundingClientRect()
      const f = frame.getBoundingClientRect()
      const left = f.left + f.width * TEXT_SHARE
      const right = f.right - MARGIN
      const dx =
        r.right > right
          ? right - r.right
          : r.left < left
            ? Math.min(left - r.left, right - r.right)
            : 0
      const dy =
        r.bottom > f.bottom - MARGIN
          ? f.bottom - MARGIN - r.bottom
          : r.top < f.top + MARGIN
            ? f.top + MARGIN - r.top
            : 0
      if (!dx && !dy) return
      const px = (v: string) =>
        parseFloat(card.style.getPropertyValue(v) || "0")
      card.style.setProperty("--dx", `${px("--dx") + dx / RATIO}px`)
      card.style.setProperty("--dy", `${px("--dy") + dy / RATIO}px`)
    }

    card.addEventListener("transitionend", fit)
    card.addEventListener(
      "mouseleave",
      () => {
        card.removeEventListener("transitionend", fit)
        card.style.removeProperty("--dx")
        card.style.removeProperty("--dy")
        delete card.dataset.framed
      },
      { once: true }
    )
  }

  return (
    <div ref={ref} className={className} onMouseOver={onOver}>
      {children}
    </div>
  )
}
