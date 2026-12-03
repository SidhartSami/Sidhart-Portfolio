import { getDictionary, type Locale } from "@/i18n"

import {
  Panel,
  PanelHeader,
  PanelTitle,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { getEducation } from "@/features/portfolio/data/localized"
import type { Education } from "@/features/portfolio/types/education"

import { EducationItem } from "./education-item"

const ID = "education"

export function Education({ locale }: { locale: Locale }) {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>{getDictionary(locale).sections.education}</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      {getEducation(locale).map((item) => (
        <div
          key={item.id}
          id={`education-${item.id}`}
          className="screen-line-bottom scroll-mt-14 p-4 pr-2"
        >
          <EducationItem key={item.id} item={item} locale={locale} />
        </div>
      ))}
    </Panel>
  )
}
