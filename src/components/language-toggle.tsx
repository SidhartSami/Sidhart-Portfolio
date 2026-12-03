"use client"

import { useEffect } from "react"
import type { Route } from "next"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { getDictionary, LOCALE_ROOTS, LOCALE_TAGS, type Locale } from "@/i18n"
import { useLocale } from "@/i18n/use-locale"
import { LanguagesIcon } from "lucide-react"
import { useHotkeys } from "react-hotkeys-hook"

import { trackEvent } from "@/lib/events"
import { useClickSound } from "@/hooks/soundcn/use-click-sound"
import { Kbd } from "@/components/ui/kbd"
import { Button } from "@/components/base/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/base/ui/tooltip"

export function LanguageToggle() {
  const locale = useLocale()
  const target: Locale = locale === "en" ? "zh" : "en"
  const t = getDictionary(locale)

  const router = useRouter()
  const [click] = useClickSound()

  // The root layout is shared by both locales, so client-side navigation
  // has to keep <html lang> in step with the URL itself.
  useEffect(() => {
    document.documentElement.lang = LOCALE_TAGS[locale]
  }, [locale])

  const switchLanguage = () => {
    click()
    trackEvent({
      name: "switch_language",
      properties: { from: locale, to: target },
    })
    // Land on the same section in the other language instead of the top.
    router.push(`${LOCALE_ROOTS[target]}${getVisibleSectionHash()}` as Route)
  }

  useHotkeys("shift+l", switchLanguage)

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            className="relative touch-manipulation gap-1.5 border-none px-1.5 text-muted-foreground hover:text-foreground"
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={
              <Link
                href={LOCALE_ROOTS[target]}
                hrefLang={LOCALE_TAGS[target]}
                aria-label={t.language.switchTo}
                onClick={(event) => {
                  // Let modified clicks open the other language in a new tab.
                  if (event.metaKey || event.ctrlKey || event.shiftKey) return
                  event.preventDefault()
                  switchLanguage()
                }}
              >
                <span
                  className="absolute size-12 pointer-fine:hidden"
                  aria-hidden
                />
                <LanguagesIcon aria-hidden />
                <span
                  lang={LOCALE_TAGS[target]}
                  className="font-mono text-xs/none tracking-wide"
                  aria-hidden
                >
                  {t.language.switchLabel}
                </span>
              </Link>
            }
          />
        }
      />
      <TooltipContent className="pr-2 pl-3">
        <div className="flex items-center gap-3">
          <span lang={LOCALE_TAGS[target]}>{t.language.switchTo}</span>
          <Kbd>⇧ L</Kbd>
        </div>
      </TooltipContent>
    </Tooltip>
  )
}

function getVisibleSectionHash(): string {
  if (window.scrollY < 200) return ""

  const headerBottom =
    document.querySelector("header")?.getBoundingClientRect().bottom ?? 0
  const panels = document.querySelectorAll<HTMLElement>("[data-slot=panel][id]")

  for (const panel of panels) {
    if (panel.getBoundingClientRect().bottom > headerBottom + 1) {
      return `#${panel.id}`
    }
  }

  return ""
}
