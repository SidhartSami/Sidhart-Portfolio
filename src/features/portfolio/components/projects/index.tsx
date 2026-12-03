import { getDictionary, type Locale } from "@/i18n"

import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { getProjects } from "@/features/portfolio/data/localized"

import { ProjectItem } from "./project-item"

const ID = "projects"

export function Projects({ locale }: { locale: Locale }) {
  const PROJECTS = getProjects(locale)

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>{getDictionary(locale).sections.projects}</a>
          <PanelTitleSup>({PROJECTS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <ul>
        {PROJECTS.map((item) => (
          <li key={item.id} className="border-b border-line">
            <ProjectItem project={item} locale={locale} />
          </li>
        ))}
      </ul>
    </Panel>
  )
}
