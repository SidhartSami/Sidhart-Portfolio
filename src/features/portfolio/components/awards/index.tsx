import { getDictionary, type Locale } from "@/i18n"
import { compareDesc } from "date-fns"

import { CollapsibleList } from "@/components/collapsible-list"
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { getAwards } from "@/features/portfolio/data/localized"

import { AwardItem } from "./award-item"

const ID = "awards"

export function Awards({ locale }: { locale: Locale }) {
  const AWARDS = getAwards(locale)
  const SORTED_AWARDS = [...AWARDS].sort((a, b) => {
    return compareDesc(new Date(a.date), new Date(b.date))
  })

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>{getDictionary(locale).sections.awards}</a>
          <PanelTitleSup>({AWARDS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <CollapsibleList
        items={SORTED_AWARDS}
        max={6}
        locale={locale}
        keyExtractor={(item) => item.id}
        renderItem={(item) => <AwardItem award={item} locale={locale} />}
      />
    </Panel>
  )
}
