import { Suspense } from "react"
import { getDictionary, type Locale } from "@/i18n"

import { getGitHubContributions } from "@/features/portfolio/data/github-contributions"

import { Panel } from "../panel"
import { GitHubContributionFallback, GitHubContributionGraph } from "./graph"

export function GitHubContributions({ locale }: { locale: Locale }) {
  const contributions = getGitHubContributions()

  return (
    <Panel className="screen-line-top-none">
      <h2 className="sr-only">{getDictionary(locale).github.heading}</h2>

      <Suspense fallback={<GitHubContributionFallback />}>
        <GitHubContributionGraph contributions={contributions} />
      </Suspense>

      <div className="h-px" />
    </Panel>
  )
}
