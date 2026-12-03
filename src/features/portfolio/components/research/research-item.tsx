import { getDictionary, type Locale } from "@/i18n"
import { FlaskConicalIcon, Paperclip } from "lucide-react"

import { Tag } from "@/components/ui/tag"
import {
  Collapsible,
  CollapsibleChevronsUpDownIcon,
} from "@/components/base/collapsible-animated"
import {
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/base/ui/collapsible"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"
import { Prose } from "@/components/base/ui/typography"
import { Markdown } from "@/components/markdown"

import type { ResearchPaper } from "../../data/research"

export function ResearchItem({
  className,
  paper,
  locale,
}: {
  className?: string
  paper: ResearchPaper
  locale: Locale
}) {
  const t = getDictionary(locale)
  const listSeparator = locale === "zh" ? "、" : ", "
  return (
    <Collapsible className={className} defaultOpen={paper.isExpanded}>
      <div className="group/research flex items-center hover:bg-accent-muted">
        <div className="mx-4 flex size-6 shrink-0 items-center justify-center rounded-lg border border-muted-foreground/15 bg-muted text-muted-foreground ring-1 ring-line ring-offset-1 ring-offset-background select-none">
          <FlaskConicalIcon className="size-4" />
        </div>

        <div className="flex-1 border-l border-dashed border-line">
          <CollapsibleTrigger className="flex w-full items-center gap-2 p-4 pr-2 text-left">
            <div className="flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <h3 className="leading-snug font-medium text-balance">
                  {paper.title}
                </h3>
                {paper.badge && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-line bg-accent-muted px-2 py-0.5 font-mono text-[11px] font-medium text-foreground">
                    {paper.badge}
                  </span>
                )}
              </div>

              {paper.collaborators && paper.collaborators.length > 0 && (
                <p className="mb-1 text-xs font-medium text-muted-foreground">
                  {t.research.collaborator}{" "}
                  {paper.collaborators.join(listSeparator)}
                </p>
              )}

              {paper.supervisors && paper.supervisors.length > 0 && (
                <p className="mb-1 text-xs font-medium text-muted-foreground">
                  {t.research.supervisors} {paper.supervisors.join(" · ")}
                </p>
              )}
            </div>

            {paper.referenceLink && (
              <Tooltip>
                <TooltipTrigger
                  render={
                    <a
                      className="relative flex size-6 shrink-0 items-center justify-center text-muted-foreground after:absolute after:-inset-2 hover:text-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
                      href={paper.referenceLink}
                      target="_blank"
                      rel="noopener"
                      aria-label={t.common.openReferenceAttachment}
                    >
                      <Paperclip />
                    </a>
                  }
                />
                <TooltipContent>
                  <p>{t.common.openReferenceAttachment}</p>
                </TooltipContent>
              </Tooltip>
            )}

            <div className="shrink-0 text-muted-foreground [&_svg]:size-4">
              <CollapsibleChevronsUpDownIcon duration={0.15} />
            </div>
          </CollapsibleTrigger>
        </div>
      </div>

      <CollapsibleContent className="overflow-hidden">
        <div className="space-y-4 border-t border-line p-4">
          {paper.description && (
            <Prose>
              <Markdown>{paper.description}</Markdown>
            </Prose>
          )}

          {paper.skills.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {paper.skills.map((skill, index) => (
                <li key={index} className="flex">
                  <Tag>{skill}</Tag>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
