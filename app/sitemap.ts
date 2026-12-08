import type { MetadataRoute } from "next"

import { docs } from "@/lib/docs"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: site.updated },
    { url: `${site.url}/components`, lastModified: site.updated },
    { url: `${site.url}/blocks`, lastModified: site.updated },
    ...docs.map((doc) => ({ url: `${site.url}/docs/${doc.slug}`, lastModified: doc.updated })),
  ]
}
