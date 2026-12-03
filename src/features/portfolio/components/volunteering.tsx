import { getDictionary, type Locale } from "@/i18n"

import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { getVolunteering } from "@/features/portfolio/data/localized"

import { ExperienceItem } from "./experiences/experience-item"

const ID = "volunteering"

export function Volunteering({ locale }: { locale: Locale }) {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>{getDictionary(locale).sections.volunteering}</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <div className="pr-2 pl-4">
        {getVolunteering(locale).map((item) => (
          <ExperienceItem key={item.id} experience={item} locale={locale} />
        ))}
      </div>
    </Panel>
  )
}
