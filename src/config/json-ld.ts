import type { Person } from "schema-dts"

import { SITE_INFO } from "@/config/site"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

/**
 * Stable @id anchors so Google can merge JSON-LD nodes across separate
 * <script> blocks (and pages) into a single entity in the Knowledge Graph.
 * The "#fragment" keeps each node id distinct from the page URL itself.
 */
export const JSON_LD_ID = {
  website: `${SITE_INFO.url}/#website`,
  person: `${SITE_INFO.url}/#person`,
} as const

export const personJsonLd: Person = {
  "@type": "Person",
  "@id": JSON_LD_ID.person,
  name: USER.displayName,
  alternateName: [USER.username, "Sidhart", "Sidhart Sami"],
  identifier: USER.username,
  image: `${SITE_INFO.url}${USER.avatar}`,
  url: SITE_INFO.url,
  jobTitle: USER.jobTitle,
  description: USER.bio,
  gender: USER.gender,
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Medical Imaging",
    "Computer Vision",
    "Reinforcement Learning",
    "Weakly Supervised Learning",
    "AI Engineering",
    "Domain Adaptation",
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "Kotlin",
    "Software Engineering",
    "Data Structures & Algorithms",
  ],
  affiliation: {
    "@type": "EducationalOrganization",
    name: "FAST NUCES (National University of Computer and Emerging Sciences)",
    url: "https://khi.nu.edu.pk",
  },
  award: [
    "Runner-Up — AI Hackathon at ACM Coder's Cup '26",
    "1st Place Winner — Google AI Seekho 2026 Hackathon",
    "Dean's Honor List — Fall 2026",
    "Bronze Medal — 10th Design, Manufacturing, and Application Award 2022",
  ],
  sameAs: SOCIAL_LINKS.filter((link) => link.sameAs).map((link) => link.href),
}
