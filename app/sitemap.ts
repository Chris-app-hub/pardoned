import type { MetadataRoute } from "next";
import { href } from "@/lib/copy";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacy", "/terms", "/credits"].flatMap((p) =>
    (["en", "es"] as const).map((lang) => ({ url: `https://padonde.co${href(lang, p)}` }))
  );
}
