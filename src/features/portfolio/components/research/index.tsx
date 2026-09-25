import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel"
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy"
import { RESEARCH_PAPERS } from "@/features/portfolio/data/research"

import { ResearchItem } from "./research-item"

const ID = "research"

export function Research() {
  if (RESEARCH_PAPERS.length === 0) return null

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Research</a>
          <PanelTitleSup>({RESEARCH_PAPERS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <ul>
        {RESEARCH_PAPERS.map((paper) => (
          <li key={paper.id} className="border-b border-line last:border-b-0">
            <ResearchItem paper={paper} />
          </li>
        ))}
      </ul>
    </Panel>
  )
}
