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

const VIEWBOX_WIDTH = 889
const VIEWBOX_HEIGHT = 546

/**
 * The SS mark extruded on a 30 degree isometric grid, built the same way as
 * the D in ncdai's CD mark (https://github.com/ncdai/chanhdai.com): each letter
 * is one continuous solid with hatched top faces, plain walls, and only its
 * visible outline stroked. Pressing it drops the top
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
      viewBox="0 0 889 546"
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
          <path d="M222.20 160.58L277.63 192.58L55.93 320.58L0.50 288.58Z" />
          <path d="M111.35 288.58L222.20 352.58L166.78 384.58L55.93 320.58Z" />
          <path d="M388.48 256.58L443.91 288.58L222.20 416.58L166.78 384.58Z" />
          <path d="M443.91 288.58L554.76 352.58L499.33 384.58L388.48 320.58Z" />
          <path d="M554.76 352.58L610.18 384.58L388.48 512.58L333.05 480.58Z" />
          <path d="M499.33 0.58L554.76 32.58L333.05 160.58L277.63 128.58Z" />
          <path d="M388.48 128.58L499.33 192.58L443.91 224.58L333.05 160.58Z" />
          <path d="M665.61 96.58L721.03 128.58L499.33 256.58L443.91 224.58Z" />
          <path d="M721.03 128.58L831.88 192.58L776.46 224.58L665.61 160.58Z" />
          <path d="M831.88 192.58L887.31 224.58L665.61 352.58L610.18 320.58Z" />
        </motion.g>

        {/* Visible edges only; both states have the same number of segments
            so Motion can interpolate between them. */}
        <motion.path
          id={ids.stroke}
          variants={{
            normal: {
              d: "M222.20 160.58L0.50 288.58M0.50 288.58L222.20 416.58M0.50 320.58L222.20 448.58M333.05 480.58L388.48 512.58M333.05 512.58L388.48 544.58M277.63 192.58L111.35 288.58M277.63 224.58L139.06 304.58M222.20 160.58L277.63 192.58M388.48 256.58L610.18 384.58M111.35 288.58L222.20 352.58M388.48 320.58L222.20 416.58M388.48 352.58L222.20 448.58M388.48 256.58L222.20 352.58M388.48 320.58L499.33 384.58M388.48 352.58L471.62 400.58M610.18 384.58L388.48 512.58M610.18 416.58L388.48 544.58M499.33 384.58L333.05 480.58M0.50 320.58L0.50 288.58M111.35 288.58L111.35 288.58M277.63 224.58L277.63 192.58M222.20 448.58L222.20 416.58M388.48 352.58L388.48 320.58M499.33 384.58L499.33 384.58M388.48 544.58L388.48 512.58M333.05 512.58L333.05 480.58M610.18 416.58L610.18 384.58M499.33 0.58L277.63 128.58M277.63 128.58L499.33 256.58M277.63 160.58L499.33 288.58M610.18 320.58L665.61 352.58M610.18 352.58L665.61 384.58M554.76 32.58L388.48 128.58M554.76 64.58L416.19 144.58M499.33 0.58L554.76 32.58M665.61 96.58L887.31 224.58M388.48 128.58L499.33 192.58M665.61 160.58L499.33 256.58M665.61 192.58L499.33 288.58M665.61 96.58L499.33 192.58M665.61 160.58L776.46 224.58M665.61 192.58L748.75 240.58M887.31 224.58L665.61 352.58M887.31 256.58L665.61 384.58M776.46 224.58L610.18 320.58M277.63 160.58L277.63 128.58M388.48 128.58L388.48 128.58M554.76 64.58L554.76 32.58M499.33 288.58L499.33 256.58M665.61 192.58L665.61 160.58M776.46 224.58L776.46 224.58M665.61 384.58L665.61 352.58M610.18 352.58L610.18 320.58M887.31 256.58L887.31 224.58",
            },
            pressed: {
              d: "M222.20 176.58L0.50 304.58M0.50 304.58L222.20 432.58M0.50 320.58L222.20 448.58M333.05 496.58L388.48 528.58M333.05 512.58L388.48 544.58M277.63 208.58L111.35 304.58M277.63 224.58L125.21 312.58M222.20 176.58L277.63 208.58M388.48 272.58L610.18 400.58M111.35 304.58L222.20 368.58M388.48 336.58L222.20 432.58M388.48 352.58L222.20 448.58M388.48 272.58L222.20 368.58M388.48 336.58L499.33 400.58M388.48 352.58L485.47 408.58M610.18 400.58L388.48 528.58M610.18 416.58L388.48 544.58M499.33 400.58L333.05 496.58M0.50 320.58L0.50 304.58M111.35 304.58L111.35 304.58M277.63 224.58L277.63 208.58M222.20 448.58L222.20 432.58M388.48 352.58L388.48 336.58M499.33 400.58L499.33 400.58M388.48 544.58L388.48 528.58M333.05 512.58L333.05 496.58M610.18 416.58L610.18 400.58M499.33 16.58L277.63 144.58M277.63 144.58L499.33 272.58M277.63 160.58L499.33 288.58M610.18 336.58L665.61 368.58M610.18 352.58L665.61 384.58M554.76 48.58L388.48 144.58M554.76 64.58L402.34 152.58M499.33 16.58L554.76 48.58M665.61 112.58L887.31 240.58M388.48 144.58L499.33 208.58M665.61 176.58L499.33 272.58M665.61 192.58L499.33 288.58M665.61 112.58L499.33 208.58M665.61 176.58L776.46 240.58M665.61 192.58L762.60 248.58M887.31 240.58L665.61 368.58M887.31 256.58L665.61 384.58M776.46 240.58L610.18 336.58M277.63 160.58L277.63 144.58M388.48 144.58L388.48 144.58M554.76 64.58L554.76 48.58M499.33 288.58L499.33 272.58M665.61 192.58L665.61 176.58M776.46 240.58L776.46 240.58M665.61 384.58L665.61 368.58M610.18 352.58L610.18 336.58M887.31 256.58L887.31 240.58",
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
        <path d="M-800 1230.75L1689 -206.28" />
        <path d="M-800 -141.59L1689 1295.44" />
        <path d="M-800 -461.59L1689 975.44" />
      </g>

      <motion.path
        className="fill-background"
        variants={{
          normal: {
            d: "M0.50 288.58L222.20 416.58L222.20 448.58L0.50 320.58ZM333.05 480.58L388.48 512.58L388.48 544.58L333.05 512.58ZM277.63 192.58L111.35 288.58L111.35 320.58L277.63 224.58ZM388.48 320.58L222.20 416.58L222.20 448.58L388.48 352.58ZM388.48 320.58L499.33 384.58L499.33 416.58L388.48 352.58ZM610.18 384.58L388.48 512.58L388.48 544.58L610.18 416.58ZM277.63 128.58L499.33 256.58L499.33 288.58L277.63 160.58ZM610.18 320.58L665.61 352.58L665.61 384.58L610.18 352.58ZM554.76 32.58L388.48 128.58L388.48 160.58L554.76 64.58ZM665.61 160.58L499.33 256.58L499.33 288.58L665.61 192.58ZM665.61 160.58L776.46 224.58L776.46 256.58L665.61 192.58ZM887.31 224.58L665.61 352.58L665.61 384.58L887.31 256.58Z",
          },
          pressed: {
            d: "M0.50 304.58L222.20 432.58L222.20 448.58L0.50 320.58ZM333.05 496.58L388.48 528.58L388.48 544.58L333.05 512.58ZM277.63 208.58L111.35 304.58L111.35 320.58L277.63 224.58ZM388.48 336.58L222.20 432.58L222.20 448.58L388.48 352.58ZM388.48 336.58L499.33 400.58L499.33 416.58L388.48 352.58ZM610.18 400.58L388.48 528.58L388.48 544.58L610.18 416.58ZM277.63 144.58L499.33 272.58L499.33 288.58L277.63 160.58ZM610.18 336.58L665.61 368.58L665.61 384.58L610.18 352.58ZM554.76 48.58L388.48 144.58L388.48 160.58L554.76 64.58ZM665.61 176.58L499.33 272.58L499.33 288.58L665.61 192.58ZM665.61 176.58L776.46 240.58L776.46 256.58L665.61 192.58ZM887.31 240.58L665.61 368.58L665.61 384.58L887.31 256.58Z",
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
