"use client"

import { usePathname } from "next/navigation"

import { getLocaleFromPathname, type Locale } from "./config"
import { getDictionary } from "./index"

/**
 * The locale is derived from the URL rather than React context, so client
 * components rendered by layouts (header, footer, bottom nav) resolve it the
 * same way as those rendered by pages, and static prerendering still works.
 */
export function useLocale(): Locale {
  return getLocaleFromPathname(usePathname())
}

export function useDictionary() {
  return getDictionary(useLocale())
}
