import { Suspense } from "react"
import { getDictionary, LOCALE_ROOTS, LOCALE_TAGS, type Locale } from "@/i18n"
import type { ProfilePage, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl, cn } from "@/lib/utils"
import { Awards } from "@/features/portfolio/components/awards"
import { Certifications } from "@/features/portfolio/components/certifications"
import { Education } from "@/features/portfolio/components/education"
import { Experiences } from "@/features/portfolio/components/experiences"
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { Hello } from "@/features/portfolio/components/hello"
import {
  Insights,
  InsightsSkeleton,
} from "@/features/portfolio/components/insights"
import { Overview } from "@/features/portfolio/components/overview"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects"
import { Research } from "@/features/portfolio/components/research"
import { SocialLinks } from "@/features/portfolio/components/social-links"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { Testimonials } from "@/features/portfolio/components/testimonials"
import { Volunteering } from "@/features/portfolio/components/volunteering"
import { EXPERIENCES } from "@/features/portfolio/data/experiences"
import { USER } from "@/features/portfolio/data/user"

export function PortfolioPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)

  return (
    <>
      <JsonLdScript data={getProfilePageJsonLd(locale)} />

      <div
        lang={LOCALE_TAGS[locale]}
        className="[--separator-height:--spacing(8)] **:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]"
      >
        <div className="mx-auto md:max-w-3xl">
          <ProfileHeader locale={locale} />
          <Separator />

          <Overview locale={locale} />
          <SocialLinks locale={locale} />
          <Separator />

          <Hello locale={locale} />
          <Separator />

          <Research locale={locale} />
          <Separator />

          <GitHubContributions locale={locale} />
          <Separator />

          <Testimonials />
          <Separator />

          <TechStack locale={locale} />
          <Separator />

          <Projects locale={locale} />
          <Separator />

          <Awards locale={locale} />
          <Separator />

          {EXPERIENCES.length > 0 && (
            <>
              <Experiences locale={locale} />
              <Separator />
            </>
          )}

          <Volunteering locale={locale} />
          <Separator />

          <Education locale={locale} />
          <Separator />

          <Certifications locale={locale} />
          <Separator />

          <Suspense fallback={<InsightsSkeleton />}>
            <Insights locale={locale} />
          </Suspense>
          <Separator />

          <div className="flex flex-col items-center justify-center border-x border-line bg-background py-6 text-center text-xs text-muted-foreground">
            <p>{t.credits.originalDesign}</p>
            <p>
              {t.credits.creditsTo}{" "}
              <a
                href="https://github.com/ncdai/chanhdai.com?utm_source=chanhdai.com"
                target="_blank"
                rel="noopener"
                className="underline hover:text-foreground"
              >
                ncdai
              </a>
              {locale === "zh" ? "。" : "."}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

function getProfilePageJsonLd(locale: Locale): WithContext<ProfilePage> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl(LOCALE_ROOTS[locale]),
    inLanguage: LOCALE_TAGS[locale],
    dateCreated: new Date(USER.dateCreated).toISOString(),
    dateModified: new Date().toISOString(),
    // Reference the Person defined in the WebSite node (rendered globally in
    // the root layout) so both blocks resolve to the same entity.
    mainEntity: { "@id": JSON_LD_ID.person },
  }
}

function Separator({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "stripe-divider h-(--separator-height) w-full border-x border-line",
        className
      )}
    />
  )
}
