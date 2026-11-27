import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.website, priority: 1 },
    { url: `${site.website}/about`, priority: 0.7 },
    { url: `${site.website}/contact`, priority: 0.7 },
    { url: `${site.website}/projects/utsav`, priority: 0.9 },
  ];
}
