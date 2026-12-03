import type { Metadata } from "next"
import { LANGUAGE_ALTERNATES, OG_LOCALES } from "@/i18n"

import { SITE_INFO } from "@/config/site"
import { PortfolioPage } from "@/features/portfolio/components/portfolio-page"
import { getUser } from "@/features/portfolio/data/localized"

const USER_ZH = getUser("zh")
const TITLE = `${USER_ZH.displayName} – ${USER_ZH.jobTitle}`

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: USER_ZH.bio,
  alternates: {
    canonical: "/zh",
    languages: LANGUAGE_ALTERNATES,
  },
  openGraph: {
    siteName: SITE_INFO.name,
    url: "/zh",
    type: "profile",
    locale: OG_LOCALES.zh,
    alternateLocale: [OG_LOCALES.en],
    title: TITLE,
    description: USER_ZH.bio,
    images: [{ url: SITE_INFO.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    title: TITLE,
    description: USER_ZH.bio,
  },
}

export default function ChineseHomePage() {
  return <PortfolioPage locale="zh" />
}
