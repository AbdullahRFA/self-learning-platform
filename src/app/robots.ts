import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/syllabus"],
      disallow: ["/login", "/register", "/forgot-password", "/reset-password", "/auth/", "/api/", "/dashboard", "/analytics", "/profile", "/general-bank", "/it-bank"],
    },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
