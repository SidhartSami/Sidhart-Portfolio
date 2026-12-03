import Image from "next/image"
import { getDictionary, type Locale } from "@/i18n"
import { addQueryParams } from "@/utils/url"
import { Paperclip } from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"

import type { Experience } from "../../types/experiences"
import { ExperiencePositionItem } from "./experience-position-item"

export function ExperienceItem({
  experience,
  locale,
}: {
  experience: Experience
  locale: Locale
}) {
  const t = getDictionary(locale)

  return (
    <div
      id={`experience-${experience.id}`}
      className="group/experience screen-line-bottom scroll-mt-14 space-y-4 py-4"
    >
      <div className="flex items-start gap-3 sm:items-center">
        <div className="flex size-6 shrink-0 items-center justify-center select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-5">
          {experience.companyLogo ? (
            <Image
              src={experience.companyLogo}
              alt={`${experience.companyName} logo`}
              width={24}
              height={24}
              quality={100}
              className="rounded-full grayscale transition-[filter] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-hover/experience:grayscale-0"
              unoptimized
              aria-hidden
            />
          ) : (
            (experience.companyIcon ?? (
              <span className="flex size-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
            ))
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-x-3 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-xl/6 font-medium">
            {experience.companyWebsite ? (
              <a
                className="link"
                href={addQueryParams(experience.companyWebsite, UTM_PARAMS)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {experience.companyName}
              </a>
            ) : (
              experience.companyName
            )}
          </h3>

          {experience.location && experience.locationType && (
            <dl className="flex min-w-0 items-center gap-1.5 text-sm whitespace-nowrap text-muted-foreground">
              <dt className="sr-only">{t.experience.location}</dt>
              <dd className="truncate">{experience.location}</dd>

              <dt className="sr-only">{t.experience.locationType}</dt>
              <dd>
                (
                {t.experience.locationTypes[experience.locationType] ??
                  experience.locationType}
                )
              </dd>

              {experience.isCurrentEmployer && (
                <>
                  <dt className="sr-only">{t.experience.employmentStatus}</dt>
                  <dd>
                    <span className="sr-only">{t.experience.current}</span>
                    <span className="relative flex size-2.5 translate-x-px translate-y-px items-center justify-center">
                      <span className="absolute inline-flex size-2.5 animate-ping rounded-full bg-info opacity-50" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-info" />
                    </span>
                  </dd>
                </>
              )}
            </dl>
          )}
        </div>

        {experience.companyWebsite && (
          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  className="relative mr-1 flex size-6 shrink-0 items-center justify-center text-muted-foreground after:absolute after:-inset-2 hover:text-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
                  href={addQueryParams(experience.companyWebsite, UTM_PARAMS)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.common.openCompanyLink(experience.companyName)}
                >
                  <Paperclip />
                </a>
              }
            />
            <TooltipContent>
              <p>{t.common.openLink}</p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      <div className="relative space-y-4 before:absolute before:left-3 before:h-full before:w-px before:bg-border">
        {experience.positions.map((position) => (
          <ExperiencePositionItem
            key={position.id}
            position={position}
            locale={locale}
          />
        ))}
      </div>
    </div>
  )
}
