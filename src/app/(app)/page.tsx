import type { Metadata } from "next"
import { LANGUAGE_ALTERNATES } from "@/i18n"

import { PortfolioPage } from "@/features/portfolio/components/portfolio-page"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: LANGUAGE_ALTERNATES,
  },
}

export default function HomePage() {
  return <PortfolioPage locale="en" />
}
