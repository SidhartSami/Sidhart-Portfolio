import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "lumenpath",
    title: "LumenPath",
    badge: "1st Place — Google AI Seekho 2026",
    tagline: "Indoor AR navigation for the spaces GPS can't reach",
    period: {
      start: "08.2026",
      end: "08.2026",
    },
    link: "https://github.com/SidhartSami/lumenpath-indoor-ar-nav",
    skills: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "Zustand",
      "A* Pathfinding",
      "Supabase",
      "Native Browser APIs",
    ],
    description:
      "A web-based AR indoor navigation system. Map any space once from a browser, guide visitors with AR arrows overlaid on their camera feed. Zero hardware, no BLE beacons, no QR codes required. Built with Next.js 16, React 19, TypeScript, Zustand, Supabase, and native browser APIs (DeviceMotionEvent, DeviceOrientationEvent, getUserMedia, Web Speech API).",
    isExpanded: true,
  },
  {
    id: "walkover",
    title: "WalkOver",
    logo: "/walkover.png",
    tagline:
      "Social fitness app where walking becomes territory — live on Google Play Store",
    period: {
      start: "2025",
      end: "2025",
    },
    link: "https://github.com/SidhartSami/WalkOver",
    skills: [
      "Kotlin",
      "Jetpack Compose",
      "Firebase",
      "OSMDroid",
      "GPS",
      "Computational Geometry",
    ],
    description:
      "Social fitness app where walking becomes territory. Each session captures GPS coordinates in real-time as GeoPoints in Firestore. On session end, those points form a claimed polygon — solving ownership conflicts when two users' polygons overlap using computational geometry on a NoSQL database with no native spatial query support. MVVM architecture; OSMDroid renders routes and territory polygons; foreground services handle reliable background GPS and step counting. Published on Google Play Store.",
  },
  {
    id: "burst",
    title: "Burst",
    logo: "/burst.png",
    tagline: "Multi-interface bandwidth bonding download manager",
    period: {
      start: "2026",
      end: "2026",
    },
    link: "https://github.com/SidhartSami/Burst",
    skills: [
      "Python",
      "FastAPI",
      "aiohttp",
      "React",
      "HTTP Range Requests",
      "Bandwidth Bonding",
    ],
    description:
      "Windows download manager that bonds multiple network interfaces simultaneously — Wi-Fi, Ethernet, LTE — splitting downloads across them using HTTP range requests to saturate all available bandwidth at once. Python / FastAPI / aiohttp backend handles multi-interface orchestration; React frontend shows real-time per-interface throughput.",
  },
]
