import type { Locale } from "@/i18n/config"

import type { Testimonial } from "../types/testimonials"
import { AWARDS } from "./awards"
import { CERTIFICATIONS } from "./certifications"
import { EDUCATION } from "./education"
import { EXPERIENCES, VOLUNTEERING } from "./experiences"
import {
  AWARDS_ZH,
  CERTIFICATIONS_ZH,
  EDUCATION_ZH,
  EXPERIENCES_ZH,
  PROJECTS_ZH,
  RESEARCH_ZH,
  TECH_STACK_TITLES_ZH,
  TESTIMONIALS_ZH,
  USER_ZH,
} from "./i18n/zh"
import { PROJECTS } from "./projects"
import { RESEARCH_PAPERS } from "./research"
import { TECH_STACK } from "./tech-stack"
import { TESTIMONIALS } from "./testimonials"
import { USER } from "./user"

// Overrides are merged item by item so English stays the single source of
// truth for structure; a missing translation falls back to English.

function mergeById<T, O extends object>(
  items: T[],
  overrides: Record<string, O>,
  getKey: (item: T) => string
): T[] {
  return items.map((item) => ({ ...item, ...overrides[getKey(item)] }))
}

export function getUser(locale: Locale) {
  if (locale === "en") return USER

  const { jobs, ...rest } = USER_ZH
  return {
    ...USER,
    ...rest,
    jobs: USER.jobs.map((job, index) => ({ ...job, ...jobs?.[index] })),
  }
}

function localizeExperiences(items: typeof EXPERIENCES, locale: Locale) {
  if (locale === "en") return items

  return items.map((experience) => {
    const { positions, ...rest } = EXPERIENCES_ZH[experience.id] ?? {}
    return {
      ...experience,
      ...rest,
      positions: experience.positions.map((position) => ({
        ...position,
        ...positions?.[position.id],
      })),
    }
  })
}

export function getExperiences(locale: Locale) {
  return localizeExperiences(EXPERIENCES, locale)
}

export function getVolunteering(locale: Locale) {
  return localizeExperiences(VOLUNTEERING, locale)
}

export function getProjects(locale: Locale) {
  return locale === "en"
    ? PROJECTS
    : mergeById(PROJECTS, PROJECTS_ZH, (item) => item.id)
}

export function getResearchPapers(locale: Locale) {
  return locale === "en"
    ? RESEARCH_PAPERS
    : mergeById(RESEARCH_PAPERS, RESEARCH_ZH, (item) => item.id)
}

export function getAwards(locale: Locale) {
  return locale === "en"
    ? AWARDS
    : mergeById(AWARDS, AWARDS_ZH, (item) => item.id)
}

export function getEducation(locale: Locale) {
  return locale === "en"
    ? EDUCATION
    : mergeById(EDUCATION, EDUCATION_ZH, (item) => item.id)
}

export function getCertifications(locale: Locale) {
  return locale === "en"
    ? CERTIFICATIONS
    : mergeById(CERTIFICATIONS, CERTIFICATIONS_ZH, (item) => item.credentialID)
}

export function getTechStack(locale: Locale) {
  if (locale === "en") return TECH_STACK

  return TECH_STACK.map((item) => ({
    ...item,
    title: TECH_STACK_TITLES_ZH[item.key] ?? item.title,
  }))
}

export function getTestimonials(locale: Locale): {
  all: Testimonial[]
  rows: [Testimonial[], Testimonial[]]
} {
  const all =
    locale === "en"
      ? TESTIMONIALS
      : mergeById(TESTIMONIALS, TESTIMONIALS_ZH, (item) => item.authorName)

  return { all, rows: [all.slice(0, 2), all.slice(2, 4)] }
}
