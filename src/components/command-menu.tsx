"use client"

import React, { useCallback, useEffect, useMemo, useState } from "react"
import {
  getDictionary,
  LOCALE_ROOTS,
  localizeHref,
  type Dictionary,
  type Locale,
} from "@/i18n"
import { useLocale } from "@/i18n/use-locale"
import { useRouter } from "@bprogress/next/app"
import {
  BoxIcon,
  BriefcaseBusinessIcon,
  CircleCheckBigIcon,
  CornerDownLeftIcon,
  CrownIcon,
  DownloadIcon,
  FileTextIcon,
  FlaskConicalIcon,
  GraduationCapIcon,
  HeartHandshakeIcon,
  LanguagesIcon,
  LayersIcon,
  MonitorIcon,
  MoonStarIcon,
  QuoteIcon,
  SunMediumIcon,
  TextInitialIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { useHotkeys } from "react-hotkeys-hook"

import { trackEvent } from "@/lib/events"
import { useClickSound } from "@/hooks/soundcn/use-click-sound"
import { useMutationObserver } from "@/hooks/use-mutation-observer"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons"
import {
  getAwards,
  getProjects,
  getResearchPapers,
} from "@/features/portfolio/data/localized"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"

import { SearchIcon } from "./icons"
import { Button } from "./ui/button"
import { Kbd, KbdGroup } from "./ui/kbd"

type CommandKind = "command" | "page" | "link"

type CommandLinkItem = {
  title: string
  href: string
  kind: CommandKind
  icon?: React.ReactElement
  iconImage?: string
  shortcut?: string
  keywords?: string[]
  openInNewTab?: boolean
}

function getPortfolioLinks(
  pages: Dictionary["commandMenu"]["pages"]
): CommandLinkItem[] {
  return [
    {
      title: pages.hello,
      href: "/#hello",
      kind: "page",
      icon: <TextInitialIcon />,
      keywords: ["about", "bio", "intro"],
    },
    {
      title: pages.recommendations,
      href: "/#testimonials",
      kind: "page",
      icon: <QuoteIcon strokeWidth={1.5} />,
      keywords: [
        "testimonials",
        "mentors",
        "teachers",
        "faculty",
        "reviews",
        "recommendations",
      ],
    },
    {
      title: pages.stack,
      href: "/#stack",
      kind: "page",
      icon: <LayersIcon />,
      keywords: ["tech stack", "skills", "technologies", "tools", "languages"],
    },
    {
      title: pages.projects,
      href: "/#projects",
      kind: "page",
      icon: <BoxIcon />,
      keywords: ["projects", "portfolio", "work", "apps", "code"],
    },
    {
      title: pages.research,
      href: "/#research",
      kind: "page",
      icon: <FlaskConicalIcon />,
      keywords: [
        "research",
        "papers",
        "publications",
        "medical imaging",
        "machine learning",
      ],
    },
    {
      title: pages.awards,
      href: "/#awards",
      kind: "page",
      icon: <CrownIcon />,
      keywords: [
        "awards",
        "achievements",
        "honors",
        "competitions",
        "hackathon",
      ],
    },
    {
      title: pages.experience,
      href: "/#experience",
      kind: "page",
      icon: <BriefcaseBusinessIcon />,
      keywords: [
        "experience",
        "teaching assistant",
        "TA",
        "work",
        "jobs",
        "fast-nuces",
      ],
    },
    {
      title: pages.volunteering,
      href: "/#volunteering",
      kind: "page",
      icon: <HeartHandshakeIcon />,
      keywords: ["volunteering", "community", "mission meow", "ml toppers"],
    },
    {
      title: pages.education,
      href: "/#education",
      kind: "page",
      icon: <GraduationCapIcon />,
      keywords: [
        "education",
        "university",
        "fast nuces",
        "degree",
        "academics",
      ],
    },
    {
      title: pages.certifications,
      href: "/#certs",
      kind: "page",
      icon: <CircleCheckBigIcon />,
      keywords: [
        "certifications",
        "certificates",
        "google",
        "ibm",
        "coursera",
        "credentials",
      ],
    },
  ]
}

function getProjectLinkItems(locale: Locale): CommandLinkItem[] {
  return getProjects(locale).flatMap((project) =>
    project.link
      ? [
          {
            title: project.title,
            href: project.link,
            kind: "link",
            icon: <BoxIcon />,
            iconImage: project.logo,
            keywords: [
              project.title,
              project.tagline ?? "",
              ...(project.skills ?? []),
            ].filter(Boolean),
            openInNewTab: true,
          },
        ]
      : []
  )
}

function getResearchLinkItems(locale: Locale): CommandLinkItem[] {
  return getResearchPapers(locale).map((paper) => ({
    title: paper.title,
    href: "/#research",
    kind: "page",
    icon: <FlaskConicalIcon />,
    keywords: [
      paper.title,
      paper.venue ?? "",
      "research",
      "paper",
      "machine learning",
      "deep learning",
      "medical imaging",
    ].filter(Boolean),
  }))
}

function getAwardLinkItems(locale: Locale): CommandLinkItem[] {
  return getAwards(locale).map((award) => ({
    title: `${award.title} — ${award.prize}`,
    href: award.referenceLink ?? "/#awards",
    kind: award.referenceLink ? "link" : "page",
    icon: <CrownIcon />,
    keywords: [award.title, award.prize, award.grade, "award", "hackathon"],
    openInNewTab: Boolean(award.referenceLink),
  }))
}

const SOCIAL_LINK_ITEMS: CommandLinkItem[] = SOCIAL_LINKS.map((item) => ({
  title: item.title,
  href: item.href,
  kind: "link",
  icon: SOCIAL_ICONS[item.name],
  openInNewTab: true,
}))

function getOtherLinkItems(t: Dictionary["commandMenu"]): CommandLinkItem[] {
  return [
    {
      title: t.downloadVcard,
      href: "/vcard",
      kind: "command",
      icon: <DownloadIcon />,
    },
    {
      title: t.llmsTxt,
      href: "/llms.txt",
      kind: "link",
      icon: <FileTextIcon />,
      openInNewTab: true,
    },
  ]
}

function getLanguageLinkItems(): CommandLinkItem[] {
  return (["en", "zh"] as const).map((locale) => ({
    title: getDictionary(locale).language.name,
    href: LOCALE_ROOTS[locale],
    kind: "page",
    icon: <LanguagesIcon />,
    keywords: ["language", "chinese", "english", "中文", "英文", "语言"],
  }))
}

export function CommandMenu({
  enabledHotkeys = false,
}: {
  enabledHotkeys?: boolean
}) {
  const router = useRouter()

  const { setTheme } = useTheme()

  const locale = useLocale()
  const t = getDictionary(locale).commandMenu

  const groups = useMemo(() => {
    // Section anchors like "/#projects" must stay inside the current locale.
    const localize = (links: CommandLinkItem[]) =>
      links.map((link) => ({ ...link, href: localizeHref(link.href, locale) }))

    return {
      portfolio: localize(getPortfolioLinks(t.pages)),
      projects: getProjectLinkItems(locale),
      research: localize(getResearchLinkItems(locale)),
      awards: localize(getAwardLinkItems(locale)),
      other: getOtherLinkItems(t),
      language: getLanguageLinkItems(),
    }
  }, [locale, t])

  const [open, setOpen] = useState(false)

  const [selectedCommandKind, setSelectedCommandKind] =
    useState<CommandKind | null>(null)

  const [click] = useClickSound()

  useHotkeys(
    "mod+k, slash",
    (e) => {
      e.preventDefault()

      setOpen((open) => {
        if (!open) {
          trackEvent({
            name: "open_command_menu",
            properties: {
              method: "keyboard",
              key: e.key === "/" ? "/" : e.metaKey ? "cmd+k" : "ctrl+k",
            },
          })
        }
        return !open
      })
    },
    { enabled: enabledHotkeys }
  )

  const handleOpenLink = useCallback(
    (href: string, openInNewTab = false) => {
      setOpen(false)

      trackEvent({
        name: "command_menu_action",
        properties: {
          action: "navigate",
          href: href,
          open_in_new_tab: openInNewTab,
        },
      })

      if (openInNewTab) {
        window.open(href, "_blank", "noopener")
      } else {
        router.push(href)
      }
    },
    [router]
  )

  const createThemeHandler = useCallback(
    (theme: "light" | "dark" | "system") => () => {
      click()
      setOpen(false)

      trackEvent({
        name: "command_menu_action",
        properties: {
          action: "change_theme",
          theme: theme,
        },
      })

      setTheme(theme)
    },
    [click, setTheme]
  )

  const handleLinkHighlight = useCallback((link: CommandLinkItem) => {
    setSelectedCommandKind(link.kind)
  }, [])

  const handleCommandHighlight = useCallback(() => {
    setSelectedCommandKind("command")
  }, [])

  return (
    <>
      <CommandMenuTrigger
        onClick={() => {
          setOpen(true)
          trackEvent({
            name: "open_command_menu",
            properties: {
              method: "click",
            },
          })
        }}
      />

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandMenuInput />

        <div className="rounded-xl bg-background ring-1 ring-border">
          <CommandList className="min-h-80 scroll-fade">
            <CommandEmpty>{t.empty}</CommandEmpty>

            <CommandLinkGroup
              heading={t.groups.portfolio}
              links={groups.portfolio}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandLinkGroup
              heading={t.groups.projects}
              links={groups.projects}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandLinkGroup
              heading={t.groups.research}
              links={groups.research}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandLinkGroup
              heading={t.groups.awards}
              links={groups.awards}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandLinkGroup
              heading={t.groups.social}
              links={SOCIAL_LINK_ITEMS}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandGroup heading={t.groups.theme}>
              <CommandMenuItem
                keywords={["theme"]}
                onHighlight={handleCommandHighlight}
                onSelect={createThemeHandler("light")}
              >
                <SunMediumIcon />
                {t.theme.light}
              </CommandMenuItem>
              <CommandMenuItem
                keywords={["theme"]}
                onHighlight={handleCommandHighlight}
                onSelect={createThemeHandler("dark")}
              >
                <MoonStarIcon />
                {t.theme.dark}
              </CommandMenuItem>
              <CommandMenuItem
                keywords={["theme"]}
                onHighlight={handleCommandHighlight}
                onSelect={createThemeHandler("system")}
              >
                <MonitorIcon />
                {t.theme.system}
              </CommandMenuItem>
            </CommandGroup>

            <CommandLinkGroup
              heading={t.groups.language}
              links={groups.language}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandLinkGroup
              heading={t.groups.other}
              links={groups.other}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />
          </CommandList>
        </div>

        <CommandMenuFooter
          selectedCommandKind={selectedCommandKind}
          labels={t.actions}
        />
      </CommandDialog>
    </>
  )
}

export default CommandMenu

function CommandMenuTrigger({ ...props }: React.ComponentProps<typeof Button>) {
  const t = getDictionary(useLocale()).commandMenu

  return (
    <Button
      data-slot="command-menu-trigger"
      className="gap-1.5 border-none px-1.5 text-muted-foreground will-change-[scale] select-none"
      variant="ghost"
      size="sm"
      {...props}
    >
      <SearchIcon />

      <span className="font-sans text-sm/4 font-medium sm:hidden">
        {t.search}
      </span>

      <KbdGroup className="hidden gap-0.75 sm:in-[.os-macos_&]:flex">
        <Kbd className="w-5 min-w-auto">⌘</Kbd>
        <Kbd className="w-5 min-w-auto">K</Kbd>
      </KbdGroup>

      <KbdGroup className="hidden gap-0.75 sm:not-[.os-macos_&]:flex">
        <Kbd>Ctrl</Kbd>
        <Kbd className="w-5 min-w-auto">K</Kbd>
      </KbdGroup>
    </Button>
  )
}

function CommandMenuInput() {
  const [searchValue, setSearchValue] = useState("")
  const t = getDictionary(useLocale()).commandMenu

  useEffect(() => {
    if (searchValue.length >= 2) {
      const timeoutId = setTimeout(() => {
        trackEvent({
          name: "command_menu_search",
          properties: {
            query: searchValue,
            query_length: searchValue.length,
          },
        })
      }, 500)

      return () => clearTimeout(timeoutId)
    }
  }, [searchValue])

  return (
    <CommandInput
      placeholder={t.placeholder}
      value={searchValue}
      onValueChange={setSearchValue}
    />
  )
}

function CommandMenuItem({
  children,
  onHighlight,
  ...props
}: React.ComponentProps<typeof CommandItem> & {
  onHighlight?: () => void
  "data-selected"?: string
  "aria-selected"?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)

  useMutationObserver(ref, (mutations) => {
    mutations.forEach((mutation) => {
      if (
        mutation.type === "attributes" &&
        mutation.attributeName === "aria-selected" &&
        ref.current?.getAttribute("aria-selected") === "true"
      ) {
        onHighlight?.()
      }
    })
  })

  return (
    <CommandItem ref={ref} {...props}>
      {children}
    </CommandItem>
  )
}

function CommandLinkGroup({
  heading,
  links,
  fallbackIcon,
  onLinkHighlight,
  onLinkSelect,
}: {
  heading: string
  links: CommandLinkItem[]
  fallbackIcon?: React.ReactElement
  onLinkHighlight: (link: CommandLinkItem) => void
  onLinkSelect: (href: string, openInNewTab?: boolean) => void
}) {
  return (
    <CommandGroup heading={heading}>
      {links.map((link) => {
        const icon = link?.icon ?? fallbackIcon ?? <React.Fragment />

        return (
          <CommandMenuItem
            key={link.href + link.title}
            keywords={link.keywords}
            onHighlight={() => onLinkHighlight(link)}
            onSelect={() => onLinkSelect(link.href, link.openInNewTab)}
          >
            {link?.iconImage ? (
              <img
                className="size-4 rounded-sm"
                src={link.iconImage}
                alt={link.title}
              />
            ) : (
              icon
            )}

            <p className="line-clamp-1">{link.title}</p>

            {link.shortcut && (
              <CommandShortcut className="font-mono tracking-[0.2em] max-sm:hidden">
                {link.shortcut}
              </CommandShortcut>
            )}
          </CommandMenuItem>
        )
      })}
    </CommandGroup>
  )
}

function CommandMenuFooter({
  selectedCommandKind,
  labels,
}: {
  selectedCommandKind: CommandKind | null
  labels: Record<CommandKind, string>
}) {
  return (
    <>
      <div className="flex h-10" />

      <div className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-between gap-2 rounded-b-2xl px-4 text-xs font-medium">
        <span className="font-mono text-xs text-muted-foreground select-none">
          Sidhart Sami
        </span>

        <div className="flex items-center gap-2 max-sm:hidden">
          <span>{labels[selectedCommandKind ?? "page"]}</span>
          <Kbd>
            <CornerDownLeftIcon />
          </Kbd>
        </div>
      </div>
    </>
  )
}
