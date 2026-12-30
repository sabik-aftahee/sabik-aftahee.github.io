import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

// Written to a file at build time, as the static export requires.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: siteUrl, changeFrequency: "monthly", priority: 1 },
        ...["projects", "activities", "honors"].map((page) => ({
            url: `${siteUrl}/${page}`,
            changeFrequency: "monthly" as const,
            priority: 0.6,
        })),
    ];
}
