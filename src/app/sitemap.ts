import type { MetadataRoute } from "next"

import { SITE_INFO } from "@/config/site"

export const revalidate = false
export const dynamic = "force-static"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const languages = {
    en: SITE_INFO.url,
    "zh-CN": `${SITE_INFO.url}/zh`,
  }

  return [
    {
      url: SITE_INFO.url,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: { languages },
    },
    {
      url: `${SITE_INFO.url}/zh`,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages },
    },
    {
      url: `${SITE_INFO.url}/vcard`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ]
}
