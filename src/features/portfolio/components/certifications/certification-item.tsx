import Image from "next/image"
import { getDictionary, type Locale } from "@/i18n"
import { format } from "date-fns"
import { CircleCheckBigIcon, Paperclip } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Collapsible,
  CollapsibleChevronsUpDownIcon,
} from "@/components/base/collapsible-animated"
import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/base/ui/collapsible"
import { Separator } from "@/components/base/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"
import { Prose } from "@/components/base/ui/typography"
import {
  AccentureIcon,
  AnimationsDevIcon,
  CourseraIcon,
  GoogleIcon,
  MetaIcon,
  MicrosoftIcon,
  VercelIcon,
} from "@/components/icons"

import type { Certification } from "../../types/certifications"

const ISSUER_ICONS: Record<string, React.ReactNode> = {
  accenture: <AccentureIcon />,
  animationsdev: <AnimationsDevIcon />,
  coursera: <CourseraIcon />,
  google: <GoogleIcon />,
  meta: <MetaIcon />,
  microsoft: <MicrosoftIcon />,
  vercel: <VercelIcon />,
}

export function CertificationItem({
  className,
  certification,
  locale,
}: {
  className?: string
  certification: Certification
  locale: Locale
}) {
  const t = getDictionary(locale).certifications
  return (
    <div
      className={cn(
        "group/certification-item relative py-2 before:absolute before:left-3 before:h-full before:w-px before:bg-border",
        className
      )}
    >
      <Collapsible
        defaultOpen={certification.isExpanded}
        disabled={!certification.courses}
      >
        <CollapsibleTrigger
          className={cn(
            "group block w-full text-left",
            "relative before:absolute before:-top-1 before:-right-1 before:-bottom-1.5 before:left-7 before:-z-1 before:rounded-lg before:transition-[background-color] before:ease-out hover:before:bg-accent-muted",
            "outline-none focus-visible:before:inset-ring-2 focus-visible:before:inset-ring-ring/50",
            "data-disabled:before:content-none"
          )}
        >
          <div className="relative z-1 mb-1 flex items-start gap-2 pr-2 text-base">
            {certification.issuerLogoURL ? (
              <Image
                src={certification.issuerLogoURL}
                alt={certification.issuer}
                width={32}
                height={32}
                quality={100}
                className="mr-1 flex size-6 shrink-0 rounded-md border border-muted-foreground/15 select-none dark:grayscale"
                unoptimized
                aria-hidden
              />
            ) : (
              <div
                className={cn(
                  "mr-1 flex size-6 shrink-0 items-center justify-center rounded-md select-none",
                  "bg-muted text-muted-foreground",
                  "border border-muted-foreground/15 ring-1 ring-line ring-offset-1 ring-offset-background",
                  "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                )}
              >
                {(certification.issuerIconName
                  ? ISSUER_ICONS[certification.issuerIconName]
                  : null) ?? <CircleCheckBigIcon />}
              </div>
            )}

            <h3 className="flex-1 font-medium text-balance">
              {certification.title}
            </h3>

            {certification.credentialURL && (
              <Tooltip>
                <TooltipTrigger
                  render={
                    <a
                      href={certification.credentialURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 flex size-6 shrink-0 items-center justify-center text-muted-foreground after:absolute after:-inset-2 hover:text-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
                      aria-label={t.verify}
                    >
                      <Paperclip />
                    </a>
                  }
                />
                <TooltipContent>
                  <p>{t.verify}</p>
                </TooltipContent>
              </Tooltip>
            )}

            <div className="shrink-0 text-muted-foreground group-data-disabled:hidden [&_svg]:h-lh [&_svg]:w-4">
              <CollapsibleChevronsUpDownIcon duration={0.15} />
            </div>
          </div>

          <dl className="flex flex-wrap items-center gap-x-2 pl-9 text-sm text-muted-foreground">
            <div>
              <dt className="sr-only">{t.issuedBy}</dt>
              <dd>
                <span aria-hidden>@</span>
                <span className="ml-0.5">{certification.issuer}</span>
              </dd>
            </div>

            <Separator
              className="data-vertical:h-4 data-vertical:self-center"
              orientation="vertical"
              aria-hidden
            />

            <div>
              <dt className="sr-only">{t.issuedOn}</dt>
              <dd>
                <time
                  dateTime={new Date(certification.issueDate).toISOString()}
                >
                  {format(new Date(certification.issueDate), "dd.MM.yyyy")}
                </time>
              </dd>
            </div>

            {certification.credentialID && (
              <>
                <Separator
                  className="data-vertical:h-4 data-vertical:self-center"
                  orientation="vertical"
                  aria-hidden
                />
                <div>
                  <dt className="sr-only">{t.credentialId}</dt>
                  <dd>ID: {certification.credentialID}</dd>
                </div>
              </>
            )}
          </dl>
        </CollapsibleTrigger>

        <CollapsibleContent className="overflow-hidden">
          {certification.courses && (
            <Prose className="pt-2 pl-9">
              <ol className="mt-2 list-inside list-decimal space-y-1 border-l border-line pl-2 text-sm text-muted-foreground">
                {certification.courses.map((course, idx) => (
                  <li
                    key={idx}
                    className="transition-colors hover:text-foreground"
                  >
                    {course}
                  </li>
                ))}
              </ol>
            </Prose>
          )}
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
