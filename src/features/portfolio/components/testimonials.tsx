"use client"

import { useRef } from "react"
import { useDictionary, useLocale } from "@/i18n/use-locale"
import { ArrowRightIcon } from "lucide-react"
import { useInView, usePageInView } from "motion/react"

import { cn } from "@/lib/utils"
import { useMediaQuery } from "@/hooks/use-media-query"
import { Button } from "@/components/base/ui/button"
import type { MarqueeContentProps } from "@/components/kibo-ui/marquee"
import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from "@/components/kibo-ui/marquee"
import {
  Testimonial,
  TestimonialAuthor,
  TestimonialAuthorName,
  TestimonialAuthorTagline,
  TestimonialAvatar,
  TestimonialAvatarImg,
  TestimonialAvatarRing,
  TestimonialQuote,
} from "@/registry/transformed/components/testimonial"
import { getTestimonials } from "@/features/portfolio/data/localized"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import type { Testimonial as TestimonialType } from "@/features/portfolio/types/testimonials"

import { Panel, PanelContent } from "./panel"

const ID = "testimonials"

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const isPageInView = usePageInView()
  const isInView = useInView(ref)
  const isDesktop = useMediaQuery("(min-width: 40rem)") // sm breakpoint
  const play = isPageInView && isInView && isDesktop

  const t = useDictionary().testimonials
  const { all, rows } = getTestimonials(useLocale())
  const row1Data = [...rows[0], ...rows[0]]
  const row2Data = [...rows[1], ...rows[1]]

  return (
    <Panel ref={ref} id={ID}>
      <div className="h-px" />
      <div className="h-4" />
      <div className="screen-line-bottom-border screen-line-bottom h-px" />

      <div className="flex flex-col items-center justify-center gap-2 py-4">
        <h2 className="text-center text-sm/none font-medium text-muted-foreground">
          {t.recommendedBy}{" "}
          <a
            href={SOCIAL.linkedin.href}
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
            className="font-medium text-foreground underline underline-offset-4 hover:text-foreground/80"
          >
            FAST-NUCES
          </a>
        </h2>
        {t.translatedNote && (
          <p className="text-center text-xs/none text-muted-foreground">
            {t.translatedNote}
          </p>
        )}
      </div>

      <div className="screen-line-bottom h-px" />

      {/* Mobile vertical list */}
      <div className="grid gap-3 py-4 sm:hidden">
        {all.map((item) => (
          <TestimonialItem
            key={item.authorName}
            className="screen-line-top screen-line-bottom"
            {...item}
          />
        ))}
      </div>

      {/* Desktop marquee rows matching Chanhdai */}
      <PanelContent className="hidden gap-2 p-2 sm:grid sm:grid-cols-2">
        <TestimonialsMarquee
          className="sm:col-span-2"
          data={row1Data}
          play={play}
        />

        <TestimonialsMarquee
          className="sm:col-span-2"
          data={row2Data}
          direction="right"
          play={play}
        />
      </PanelContent>

      <div className="screen-line-top flex justify-center py-4">
        <Button
          className="gap-2 pr-2.5 pl-3 shadow-[inset_0_0_1px] shadow-foreground/20"
          variant="secondary"
          size="sm"
          nativeButton={false}
          render={
            <a
              href={`${SOCIAL.linkedin.href}details/recommendations/`}
              target="_blank"
              rel="noopener"
            >
              {t.allOnLinkedIn}
              <ArrowRightIcon className="size-3.5" />
            </a>
          }
        />
      </div>
    </Panel>
  )
}

function TestimonialsMarquee({
  data,
  direction,
  play,
  className,
}: {
  data: TestimonialType[]
  direction?: MarqueeContentProps["direction"]
  play?: boolean
  className?: string
}) {
  return (
    <Marquee className={className}>
      <MarqueeFade side="left" />
      <MarqueeFade side="right" />

      <MarqueeContent
        className="[&_.rfm-initial-child-container]:items-stretch! [&_.rfm-marquee]:items-stretch!"
        play={play}
        pauseOnHover={false}
        direction={direction}
        speed={30}
      >
        {data.map((item, index) => (
          <MarqueeItem
            key={`${item.authorName}-${index}`}
            className="mx-1 h-full w-sm rounded-xl bg-background inset-ring-1 inset-ring-foreground/15 transition-[background-color] ease-out hover:bg-accent-muted"
          >
            <TestimonialItem {...item} />
          </MarqueeItem>
        ))}
      </MarqueeContent>
    </Marquee>
  )
}

function TestimonialItem({
  className,
  authorAvatar,
  authorName,
  authorTagline,
  url,
  quote,
}: TestimonialType & { className?: string }) {
  return (
    <Testimonial
      className={cn(
        "group/testimonial relative flex flex-col justify-between",
        className
      )}
    >
      <TestimonialQuote className="font-serif text-sm">
        <p className="line-clamp-4 leading-relaxed">“{quote}”</p>
      </TestimonialQuote>

      <TestimonialAuthor>
        <TestimonialAvatar>
          <TestimonialAvatarImg
            className="grayscale transition-[filter] duration-300 ease-[cubic-bezier(0.42,0,0.58,1)] group-hover/testimonial:grayscale-0"
            src={authorAvatar}
            alt={authorName}
          />
          <TestimonialAvatarRing />
        </TestimonialAvatar>

        <TestimonialAuthorName>
          <a href={url} target="_blank" rel="noopener">
            <span className="absolute inset-0" aria-hidden />
            {authorName}
          </a>
        </TestimonialAuthorName>
        <TestimonialAuthorTagline className="line-clamp-1">
          {authorTagline}
        </TestimonialAuthorTagline>
      </TestimonialAuthor>
    </Testimonial>
  )
}
