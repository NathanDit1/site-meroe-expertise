import type { MetadataRoute } from "next";
import { AIDES } from "@/lib/aides";
import { MENU, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...MENU.map((m) => m.href), ...AIDES.map((a) => `/aides/${a.slug}`), "/contact"].map((p) => ({ url: `${SITE.url}${p}` }));
}
