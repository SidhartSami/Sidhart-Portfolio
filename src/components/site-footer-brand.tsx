"use client"

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

const VIEWBOX_WIDTH = 1922

/**
 * "SidhartSami" set on a 32-unit block grid in the style of ncdai's
 * logotype (https://github.com/ncdai/chanhdai.com), with the two S's at full
 * height like the initials in "chanhDai".
 */
export function SiteFooterInteractiveLogotype() {
  const shouldReduceMotion = useReducedMotion()

  const gradientX1Raw = useMotionValue(0.5)
  const gradientX1 = useSpring(
    useTransform(gradientX1Raw, [0, 1], [0, VIEWBOX_WIDTH]),
    {
      stiffness: 150,
      damping: 25,
    }
  )

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return

    const containerRect = event.currentTarget.getBoundingClientRect()
    gradientX1Raw.set(
      (event.clientX - containerRect.left) / containerRect.width
    )
  }

  const handleMouseLeave = () => {
    if (shouldReduceMotion) return
    gradientX1Raw.set(0.5)
  }

  return (
    <div className="screen-line-bottom after:z-1 after:bg-foreground/15">
      <div
        className="overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="flex w-full translate-y-[37.5%] items-center justify-center">
          <svg
            className="container size-full"
            viewBox="0 0 1922 258"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <use href="#logotype-glyphs" fill="url(#logotype-hatch)" />
            {/* Clears the hatch under the translucent outline, below the
                gradient so it still paints solid on hover. */}
            <use
              href="#logotype-glyphs"
              className="stroke-background"
              strokeWidth="2"
              fill="none"
            />
            <use href="#logotype-glyphs" fill="url(#logotype-gradient)" />
            <use
              href="#logotype-glyphs"
              className="stroke-foreground/10"
              strokeWidth="2"
              fill="none"
            />
            <defs>
              {/* Each block is its own subpath, so the outline also draws the
                  joins between blocks, as in the original logotype. */}
              <path
                id="logotype-glyphs"
                d="M33 1L129 1L129 33L33 33ZM129 33L161 33L161 65L129 65ZM1 33L33 33L33 97L1 97ZM33 97L129 97L129 129L33 129ZM129 129L161 129L161 225L129 225ZM33 225L129 225L129 257L33 257ZM1 193L33 193L33 225L1 225ZM225 1L257 1L257 33L225 33ZM193 65L257 65L257 257L225 257L225 97L193 97ZM417 1L449 1L449 257L417 257L417 97L321 97L321 65L417 65ZM289 97L321 97L321 225L289 225ZM321 225L417 225L417 257L321 257ZM481 1L513 1L513 65L609 65L609 97L513 97L513 257L481 257ZM609 97L641 97L641 257L609 257ZM705 65L833 65L833 257L801 257L801 225L769 225L769 193L801 193L801 97L705 97ZM673 97L705 97L705 225L673 225ZM705 225L769 225L769 257L705 257ZM865 65L993 65L993 97L897 97L897 257L865 257ZM993 97L1025 97L1025 129L993 129ZM1089 1L1121 1L1121 65L1185 65L1185 97L1121 97L1121 225L1089 225L1089 97L1057 97L1057 65L1089 65ZM1121 225L1185 225L1185 257L1121 257ZM1249 1L1345 1L1345 33L1249 33ZM1345 33L1377 33L1377 65L1345 65ZM1217 33L1249 33L1249 97L1217 97ZM1249 97L1345 97L1345 129L1249 129ZM1345 129L1377 129L1377 225L1345 225ZM1249 225L1345 225L1345 257L1249 257ZM1217 193L1249 193L1249 225L1217 225ZM1441 65L1569 65L1569 257L1537 257L1537 225L1505 225L1505 193L1537 193L1537 97L1441 97ZM1409 97L1441 97L1441 225L1409 225ZM1441 225L1505 225L1505 257L1441 257ZM1601 65L1697 65L1697 97L1633 97L1633 257L1601 257ZM1697 97L1729 97L1729 257L1697 257ZM1729 65L1793 65L1793 97L1729 97ZM1793 97L1825 97L1825 257L1793 257ZM1889 1L1921 1L1921 33L1889 33ZM1857 65L1921 65L1921 257L1889 257L1889 97L1857 97Z"
              />

              {/* Offset to the 32-unit glyph grid so the hatch meets every
                  corner the same way. */}
              <pattern
                id="logotype-hatch"
                x="1"
                y="1"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
              >
                <path
                  className="stroke-line"
                  d="M-1 1l2-2M0 8l8-8M7 9l2-2"
                  strokeWidth="1"
                />
              </pattern>

              <motion.linearGradient
                id="logotype-gradient"
                x1={gradientX1}
                y1="1"
                x2="961"
                y2="257"
                gradientUnits="userSpaceOnUse"
              >
                <stop
                  offset="0.625"
                  stopColor="var(--foreground)"
                  stopOpacity="0"
                />
                <stop offset="1" stopColor="var(--foreground)" />
              </motion.linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-1/2 hidden h-px w-[50%] max-w-full -translate-x-1/2 dark:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0) 0%, rgba(228, 228, 231, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
        }}
        aria-hidden
      />
    </div>
  )
}
