"use client"

import { useEffect, useId, useRef } from "react"
import type { Transition } from "motion/react"
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import { metalClickSound } from "@/lib/soundcn/metal-click"
import { useSound } from "@/hooks/soundcn/use-sound"

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
}

const VIEWBOX_WIDTH = 778
const VIEWBOX_HEIGHT = 546

/**
 * The SS mark extruded on a 30 degree isometric grid, built the same way as
 * ncdai's CD mark (https://github.com/ncdai/chanhdai.com): hatched top faces,
 * plain walls, and only the visible edges stroked. Pressing it drops the top
 * faces by half a block while the walls compress, like a key.
 */
export function ChanhDaiMarkIsometric() {
  const id = useId()
  const ids = {
    facePattern: `ss-face-pattern-${id}`,
    faceFill: `ss-face-fill-${id}`,
    stroke: `ss-stroke-${id}`,
    radialGradient: `ss-radial-gradient-${id}`,
  }

  const ref = useRef<SVGSVGElement>(null)

  const [play] = useSound(metalClickSound)

  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(ref, { margin: "80px" })

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const cx = useSpring(useTransform(mouseX, [0, 1], [0, VIEWBOX_WIDTH]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  const cy = useSpring(useTransform(mouseY, [0, 1], [0, VIEWBOX_HEIGHT]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  useEffect(() => {
    if (shouldReduceMotion || !isInView) {
      return
    }

    if (window.matchMedia("(hover: none)").matches) {
      return
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [shouldReduceMotion, isInView, mouseX, mouseY])

  return (
    <motion.svg
      ref={ref}
      className="h-auto w-full touch-manipulation overflow-visible [--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [--stroke:color-mix(in_oklab,var(--foreground)_16%,var(--background))]"
      viewBox="0 0 778 546"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      initial="normal"
      whileTap="pressed"
      onTap={() => play()}
    >
      <defs>
        <pattern
          id={ids.facePattern}
          x="0"
          y="0"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2 -2M0 10l10 -10M9 11l2 -2"
            stroke="var(--pattern)"
            strokeWidth="1"
          />
        </pattern>

        {/* y, not a transform string: Motion runs those on WAAPI, which the
            <use> copies don't follow, so the hatch drifts off the outline. */}
        <motion.g
          id={ids.faceFill}
          variants={{
            normal: { y: 0 },
            pressed: { y: 16 },
          }}
          transition={transition}
        >
          <path d="M166.78 160.58L222.20 192.58L55.93 288.58L0.50 256.58Z" />
          <path d="M55.93 288.58L166.78 352.58L111.35 384.58L0.50 320.58Z" />
          <path d="M277.63 288.58L333.05 320.58L222.20 384.58L166.78 352.58Z" />
          <path d="M388.48 288.58L499.33 352.58L443.91 384.58L333.05 320.58Z" />
          <path d="M443.91 384.58L499.33 416.58L333.05 512.58L277.63 480.58Z" />
          <path d="M443.91 0.58L499.33 32.58L333.05 128.58L277.63 96.58Z" />
          <path d="M333.05 128.58L443.91 192.58L388.48 224.58L277.63 160.58Z" />
          <path d="M554.76 128.58L610.18 160.58L499.33 224.58L443.91 192.58Z" />
          <path d="M665.61 128.58L776.46 192.58L721.03 224.58L610.18 160.58Z" />
          <path d="M721.03 224.58L776.46 256.58L610.18 352.58L554.76 320.58Z" />
        </motion.g>

        {/* Visible edges only; both states have the same number of segments
            so Motion can interpolate between them. */}
        <motion.path
          id={ids.stroke}
          variants={{
            normal: {
              d: "M166.78 160.58L222.20 192.58M222.20 192.58L55.93 288.58M55.93 288.58L0.50 256.58M0.50 256.58L166.78 160.58M222.20 224.58L83.64 304.58M0.50 288.58L28.21 304.58M222.20 224.58L222.20 192.58M55.93 288.58L55.93 288.58M0.50 288.58L0.50 256.58M55.93 288.58L166.78 352.58M166.78 352.58L111.35 384.58M111.35 384.58L0.50 320.58M0.50 320.58L55.93 288.58M166.78 384.58L111.35 416.58M0.50 352.58L111.35 416.58M166.78 384.58L166.78 352.58M111.35 416.58L111.35 384.58M0.50 352.58L0.50 320.58M277.63 288.58L333.05 320.58M333.05 320.58L222.20 384.58M222.20 384.58L166.78 352.58M166.78 352.58L277.63 288.58M333.05 352.58L222.20 416.58M166.78 384.58L222.20 416.58M333.05 352.58L333.05 320.58M222.20 416.58L222.20 384.58M388.48 288.58L499.33 352.58M499.33 352.58L443.91 384.58M443.91 384.58L333.05 320.58M333.05 320.58L388.48 288.58M499.33 384.58L471.62 400.58M333.05 352.58L416.19 400.58M499.33 384.58L499.33 352.58M443.91 384.58L443.91 384.58M443.91 384.58L499.33 416.58M499.33 416.58L333.05 512.58M333.05 512.58L277.63 480.58M277.63 480.58L443.91 384.58M499.33 448.58L333.05 544.58M277.63 512.58L333.05 544.58M499.33 448.58L499.33 416.58M333.05 544.58L333.05 512.58M277.63 512.58L277.63 480.58M443.91 0.58L499.33 32.58M499.33 32.58L333.05 128.58M333.05 128.58L277.63 96.58M277.63 96.58L443.91 0.58M499.33 64.58L360.77 144.58M277.63 128.58L305.34 144.58M499.33 64.58L499.33 32.58M333.05 128.58L333.05 128.58M277.63 128.58L277.63 96.58M333.05 128.58L443.91 192.58M443.91 192.58L388.48 224.58M388.48 224.58L277.63 160.58M277.63 160.58L333.05 128.58M443.91 224.58L388.48 256.58M277.63 192.58L388.48 256.58M443.91 224.58L443.91 192.58M388.48 256.58L388.48 224.58M277.63 192.58L277.63 160.58M554.76 128.58L610.18 160.58M610.18 160.58L499.33 224.58M499.33 224.58L443.91 192.58M443.91 192.58L554.76 128.58M610.18 192.58L499.33 256.58M443.91 224.58L499.33 256.58M610.18 192.58L610.18 160.58M499.33 256.58L499.33 224.58M665.61 128.58L776.46 192.58M776.46 192.58L721.03 224.58M721.03 224.58L610.18 160.58M610.18 160.58L665.61 128.58M776.46 224.58L748.75 240.58M610.18 192.58L693.32 240.58M776.46 224.58L776.46 192.58M721.03 224.58L721.03 224.58M721.03 224.58L776.46 256.58M776.46 256.58L610.18 352.58M610.18 352.58L554.76 320.58M554.76 320.58L721.03 224.58M776.46 288.58L610.18 384.58M554.76 352.58L610.18 384.58M776.46 288.58L776.46 256.58M610.18 384.58L610.18 352.58M554.76 352.58L554.76 320.58",
            },
            pressed: {
              d: "M166.78 176.58L222.20 208.58M222.20 208.58L55.93 304.58M55.93 304.58L0.50 272.58M0.50 272.58L166.78 176.58M222.20 224.58L69.78 312.58M0.50 288.58L42.07 312.58M222.20 224.58L222.20 208.58M55.93 304.58L55.93 304.58M0.50 288.58L0.50 272.58M55.93 304.58L166.78 368.58M166.78 368.58L111.35 400.58M111.35 400.58L0.50 336.58M0.50 336.58L55.93 304.58M166.78 384.58L111.35 416.58M0.50 352.58L111.35 416.58M166.78 384.58L166.78 368.58M111.35 416.58L111.35 400.58M0.50 352.58L0.50 336.58M277.63 304.58L333.05 336.58M333.05 336.58L222.20 400.58M222.20 400.58L166.78 368.58M166.78 368.58L277.63 304.58M333.05 352.58L222.20 416.58M166.78 384.58L222.20 416.58M333.05 352.58L333.05 336.58M222.20 416.58L222.20 400.58M388.48 304.58L499.33 368.58M499.33 368.58L443.91 400.58M443.91 400.58L333.05 336.58M333.05 336.58L388.48 304.58M499.33 384.58L457.76 408.58M333.05 352.58L430.05 408.58M499.33 384.58L499.33 368.58M443.91 400.58L443.91 400.58M443.91 400.58L499.33 432.58M499.33 432.58L333.05 528.58M333.05 528.58L277.63 496.58M277.63 496.58L443.91 400.58M499.33 448.58L333.05 544.58M277.63 512.58L333.05 544.58M499.33 448.58L499.33 432.58M333.05 544.58L333.05 528.58M277.63 512.58L277.63 496.58M443.91 16.58L499.33 48.58M499.33 48.58L333.05 144.58M333.05 144.58L277.63 112.58M277.63 112.58L443.91 16.58M499.33 64.58L346.91 152.58M277.63 128.58L319.20 152.58M499.33 64.58L499.33 48.58M333.05 144.58L333.05 144.58M277.63 128.58L277.63 112.58M333.05 144.58L443.91 208.58M443.91 208.58L388.48 240.58M388.48 240.58L277.63 176.58M277.63 176.58L333.05 144.58M443.91 224.58L388.48 256.58M277.63 192.58L388.48 256.58M443.91 224.58L443.91 208.58M388.48 256.58L388.48 240.58M277.63 192.58L277.63 176.58M554.76 144.58L610.18 176.58M610.18 176.58L499.33 240.58M499.33 240.58L443.91 208.58M443.91 208.58L554.76 144.58M610.18 192.58L499.33 256.58M443.91 224.58L499.33 256.58M610.18 192.58L610.18 176.58M499.33 256.58L499.33 240.58M665.61 144.58L776.46 208.58M776.46 208.58L721.03 240.58M721.03 240.58L610.18 176.58M610.18 176.58L665.61 144.58M776.46 224.58L734.89 248.58M610.18 192.58L707.18 248.58M776.46 224.58L776.46 208.58M721.03 240.58L721.03 240.58M721.03 240.58L776.46 272.58M776.46 272.58L610.18 368.58M610.18 368.58L554.76 336.58M554.76 336.58L721.03 240.58M776.46 288.58L610.18 384.58M554.76 352.58L610.18 384.58M776.46 288.58L776.46 272.58M610.18 384.58L610.18 368.58M554.76 352.58L554.76 336.58",
            },
          }}
          transition={transition}
        />

        <motion.radialGradient
          id={ids.radialGradient}
          cx={cx}
          cy={cy}
          r="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            className="dark:[stop-color:#fff]"
            stopColor="var(--color-zinc-700)"
          />
          <stop
            className="dark:[stop-color:var(--color-zinc-600)]"
            offset="1"
            stopColor="var(--color-zinc-400)"
            stopOpacity="0"
          />
        </motion.radialGradient>
      </defs>

      <g className="stroke-line" strokeWidth="1" strokeDasharray="4 2">
        <path d="M-800 1198.75L1578 -174.19" />
        <path d="M-800 -109.59L1578 1263.35" />
        <path d="M-800 -429.59L1578 943.35" />
      </g>

      <motion.path
        className="fill-background"
        variants={{
          normal: {
            d: "M222.20 192.58L55.93 288.58L55.93 320.58L222.20 224.58ZM0.50 256.58L55.93 288.58L55.93 320.58L0.50 288.58ZM166.78 352.58L111.35 384.58L111.35 416.58L166.78 384.58ZM0.50 320.58L111.35 384.58L111.35 416.58L0.50 352.58ZM333.05 320.58L222.20 384.58L222.20 416.58L333.05 352.58ZM166.78 352.58L222.20 384.58L222.20 416.58L166.78 384.58ZM499.33 352.58L443.91 384.58L443.91 416.58L499.33 384.58ZM333.05 320.58L443.91 384.58L443.91 416.58L333.05 352.58ZM499.33 416.58L333.05 512.58L333.05 544.58L499.33 448.58ZM277.63 480.58L333.05 512.58L333.05 544.58L277.63 512.58ZM499.33 32.58L333.05 128.58L333.05 160.58L499.33 64.58ZM277.63 96.58L333.05 128.58L333.05 160.58L277.63 128.58ZM443.91 192.58L388.48 224.58L388.48 256.58L443.91 224.58ZM277.63 160.58L388.48 224.58L388.48 256.58L277.63 192.58ZM610.18 160.58L499.33 224.58L499.33 256.58L610.18 192.58ZM443.91 192.58L499.33 224.58L499.33 256.58L443.91 224.58ZM776.46 192.58L721.03 224.58L721.03 256.58L776.46 224.58ZM610.18 160.58L721.03 224.58L721.03 256.58L610.18 192.58ZM776.46 256.58L610.18 352.58L610.18 384.58L776.46 288.58ZM554.76 320.58L610.18 352.58L610.18 384.58L554.76 352.58Z",
          },
          pressed: {
            d: "M222.20 208.58L55.93 304.58L55.93 320.58L222.20 224.58ZM0.50 272.58L55.93 304.58L55.93 320.58L0.50 288.58ZM166.78 368.58L111.35 400.58L111.35 416.58L166.78 384.58ZM0.50 336.58L111.35 400.58L111.35 416.58L0.50 352.58ZM333.05 336.58L222.20 400.58L222.20 416.58L333.05 352.58ZM166.78 368.58L222.20 400.58L222.20 416.58L166.78 384.58ZM499.33 368.58L443.91 400.58L443.91 416.58L499.33 384.58ZM333.05 336.58L443.91 400.58L443.91 416.58L333.05 352.58ZM499.33 432.58L333.05 528.58L333.05 544.58L499.33 448.58ZM277.63 496.58L333.05 528.58L333.05 544.58L277.63 512.58ZM499.33 48.58L333.05 144.58L333.05 160.58L499.33 64.58ZM277.63 112.58L333.05 144.58L333.05 160.58L277.63 128.58ZM443.91 208.58L388.48 240.58L388.48 256.58L443.91 224.58ZM277.63 176.58L388.48 240.58L388.48 256.58L277.63 192.58ZM610.18 176.58L499.33 240.58L499.33 256.58L610.18 192.58ZM443.91 208.58L499.33 240.58L499.33 256.58L443.91 224.58ZM776.46 208.58L721.03 240.58L721.03 256.58L776.46 224.58ZM610.18 176.58L721.03 240.58L721.03 256.58L610.18 192.58ZM776.46 272.58L610.18 368.58L610.18 384.58L776.46 288.58ZM554.76 336.58L610.18 368.58L610.18 384.58L554.76 352.58Z",
          },
        }}
        transition={transition}
      />

      <use href={`#${ids.faceFill}`} className="fill-background" />
      <use href={`#${ids.faceFill}`} fill={`url(#${ids.facePattern})`} />

      <use href={`#${ids.stroke}`} stroke="var(--stroke)" />
      <use href={`#${ids.stroke}`} stroke={`url(#${ids.radialGradient})`} />
    </motion.svg>
  )
}
