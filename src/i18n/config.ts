export const LOCALES = ["en", "zh"] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = "en"

/** BCP 47 tags for `<html lang>`, `hreflang` and `Intl` APIs. */
export const LOCALE_TAGS: Record<Locale, string> = {
  en: "en",
  zh: "zh-CN",
}

export const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  zh: "zh_CN",
}

/** Root path of each locale; English stays at the site root. */
export const LOCALE_ROOTS: Record<Locale, "/" | "/zh"> = {
  en: "/",
  zh: "/zh",
}

export function getLocaleFromPathname(pathname: string | null): Locale {
  return pathname && /^\/zh(\/|$)/.test(pathname) ? "zh" : DEFAULT_LOCALE
}

/**
 * Prefixes a site-internal href with the locale root, e.g. `/#projects`
 * becomes `/zh#projects`. External URLs are returned unchanged.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE || !href.startsWith("/")) {
    return href
  }

  const root = LOCALE_ROOTS[locale]
  if (href === "/") return root
  if (href.startsWith("/#")) return `${root}${href.slice(1)}`
  return `${root}${href}`
}

/** `hreflang` alternates shared by every localized page's metadata. */
export const LANGUAGE_ALTERNATES = {
  [LOCALE_TAGS.en]: LOCALE_ROOTS.en,
  [LOCALE_TAGS.zh]: LOCALE_ROOTS.zh,
  "x-default": LOCALE_ROOTS.en,
}
