import { getDictionary, type Locale } from "@/i18n"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/base/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/base/ui/collapsible"
import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { getExperiences } from "@/features/portfolio/data/localized"
import type { Experience } from "@/features/portfolio/types/experiences"

import { ExperienceItem } from "./experience-item"

const ID = "experience"
const MAX = 3

export function Experiences({ locale }: { locale: Locale }) {
  const EXPERIENCES = getExperiences(locale)
  const t = getDictionary(locale)

  if (EXPERIENCES.length === 0) {
    return null
  }

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>{t.sections.experience}</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <div className="pr-2 pl-4">
        <ExperienceList
          experiences={EXPERIENCES.slice(0, MAX)}
          locale={locale}
        />
      </div>

      {EXPERIENCES.length > MAX && (
        <Collapsible className="group/collapsible">
          <CollapsibleContent render={<div className="pr-2 pl-4" />}>
            <ExperienceList
              experiences={EXPERIENCES.slice(MAX)}
              locale={locale}
            />
          </CollapsibleContent>

          <div className="-mt-px flex items-center justify-center py-2">
            <CollapsibleTrigger
              render={
                <Button
                  className="gap-2 pr-2.5 pl-3"
                  variant="secondary"
                  size="sm"
                >
                  <span className="hidden group-data-closed/collapsible:block">
                    {t.common.showMore}
                  </span>

                  <span className="hidden group-data-open/collapsible:block">
                    {t.common.showLess}
                  </span>

                  <ChevronDownIcon className="group-data-open/collapsible:rotate-180" />
                </Button>
              }
            />
          </div>
        </Collapsible>
      )}
    </Panel>
  )
}

function ExperienceList({
  experiences,
  locale,
}: {
  experiences: Experience[]
  locale: Locale
}) {
  return (
    <>
      {experiences.map((experience) => (
        <ExperienceItem
          key={experience.id}
          experience={experience}
          locale={locale}
        />
      ))}
    </>
  )
}
