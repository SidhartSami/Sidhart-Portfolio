"use client"

import { useId, useSyncExternalStore } from "react"
import { useDictionary } from "@/i18n/use-locale"

import { InkFilter } from "@/components/ink-filter"
import { InlineScript } from "@/components/inline-script"
import { PanelTitle } from "@/features/portfolio/components/panel"

const ID = "hello"

type GreetingLabels = { morning: string; afternoon: string; evening: string }

export function HelloTitle() {
  const inkId = useId()
  const t = useDictionary().hello
  const labels: GreetingLabels = {
    morning: t.morning,
    afternoon: t.afternoon,
    evening: t.evening,
  }

  // Server renders "Hello" for SEO; the client snapshot resolves the viewer's
  // local greeting, which also covers client-side navigation (no inline script).
  const greeting = useSyncExternalStore(
    () => () => {},
    () => getGreeting(labels),
    () => t.ssrGreeting
  )

  return (
    <>
      {/* Sibling, not child: the inline script replaces the title's
          textContent, which would remove the filter before hydration. */}
      <InkFilter id={inkId} />

      <PanelTitle
        as="div"
        id={`${ID}-greeting`}
        className="font-handwritten leading-none"
        style={{ filter: `url(#${inkId})` }}
        aria-hidden
        suppressHydrationWarning
      >
        {greeting}
      </PanelTitle>

      <InlineScript html={getInlineScript(`${ID}-greeting`, labels)} />
    </>
  )
}

// Self-contained (globals only) so it can be serialized via `.toString()` into
// the pre-hydration script as well as used as the client snapshot.
function getGreeting(labels: GreetingLabels) {
  const hour = new Date().getHours()
  if (hour >= 0 && hour < 12) return labels.morning
  if (hour >= 12 && hour < 17) return labels.afternoon
  return labels.evening
}

function runGreetingScript(
  elementId: string,
  labels: GreetingLabels,
  compute: typeof getGreeting
) {
  try {
    const el = document.getElementById(elementId)
    if (el) el.textContent = compute(labels)
  } catch {}
}

// Blocking inline script that paints the greeting before hydration on the
// initial document load (Next.js "prevent flash before hydration").
function getInlineScript(elementId: string, labels: GreetingLabels) {
  return `(${runGreetingScript.toString()})(${JSON.stringify(elementId)},${JSON.stringify(labels)},${getGreeting.toString()})`
}
