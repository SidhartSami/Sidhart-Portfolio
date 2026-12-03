"use client"

import React from "react"
import { useDictionary } from "@/i18n/use-locale"
import { useHotkeys } from "react-hotkeys-hook"

import { useAvatarLights } from "@/hooks/use-avatar-lights"

export function AvatarLightsToggle(
  props: Omit<React.ComponentProps<"button">, "onClick">
) {
  const { toggleLights } = useAvatarLights()
  const t = useDictionary()

  useHotkeys("l", toggleLights)

  return (
    <button
      aria-label={t.profile.toggleAvatarLights}
      onClick={toggleLights}
      {...props}
    />
  )
}
