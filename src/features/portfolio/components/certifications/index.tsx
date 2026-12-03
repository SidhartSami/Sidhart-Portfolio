import { getDictionary, type Locale } from "@/i18n"

import { CollapsibleList } from "@/components/collapsible-list"
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { getCertifications } from "@/features/portfolio/data/localized"

import { CertificationItem } from "./certification-item"

const ID = "certs"

export function Certifications({ locale }: { locale: Locale }) {
  const CERTIFICATIONS = getCertifications(locale)

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>{getDictionary(locale).sections.certifications}</a>
          <PanelTitleSup>({CERTIFICATIONS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <CollapsibleList
        items={CERTIFICATIONS}
        max={6}
        locale={locale}
        renderItem={(item) => (
          <CertificationItem certification={item} locale={locale} />
        )}
      />
    </Panel>
  )
}
