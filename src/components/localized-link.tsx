"use client"

import type { Route } from "next"
import Link from "next/link"
import { localizeHref } from "@/i18n"
import { useLocale } from "@/i18n/use-locale"

/** A `next/link` that keeps internal hrefs inside the current locale. */
export function LocalizedLink({
  href,
  ...props
}: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string }) {
  const locale = useLocale()
  return <Link href={localizeHref(href, locale) as Route} {...props} />
}
