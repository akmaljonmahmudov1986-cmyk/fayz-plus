import type { MetadataRoute } from "next";
import { clinic } from "@/lib/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  const pair = (path: string) => {
    const languages = { "uz-Cyrl": `${clinic.url}${path || "/"}`, "uz-Latn": `${clinic.url}/lotin${path}` };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  };
  return [...pair(""), ...pair("/maxfiylik")];
}
