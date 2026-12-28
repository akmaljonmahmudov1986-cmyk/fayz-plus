import type { Metadata } from "next";
import Tracking from "@/components/Tracking";
import { clinic, facebookDomainVerification } from "@/lib/clinic";
import { home, write, type Script } from "@/lib/script";
import "@/app/globals.css";

export function siteMetadata(script: Script): Metadata {
  const title = write("Grija, umurtqa va nerv kasalliklarini davolash | Fayz Plus", script);
  const description = write(
    "Andijondagi Fayz Plus klinikasi: grija, bel va bo'yin og'rig'i, umurtqa pog'onasi kasalliklari, uch shoxli nerv nevralgiyasi. O'zbekiston va qo'shni davlatlardan ko'rikka yozilish.",
    script,
  );
  return {
    metadataBase: new URL(clinic.url),
    title: { default: title, template: `%s | ${write("Fayz Plus", script)}` },
    description,
    alternates: { canonical: home[script], languages: { "uz-Cyrl": "/", "uz-Latn": "/lotin", "x-default": "/" } },
    openGraph: { type: "website", locale: "uz_UZ", siteName: clinic.name, url: home[script], title, description, images: [{ url: "/og.png", width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", images: ["/og.png"] },
    formatDetection: { telephone: false },
    other: { "facebook-domain-verification": facebookDomainVerification },
  };
}

export default function Shell({ script, font, children }: { script: Script; font: string; children: React.ReactNode }) {
  return (
    <html lang={script === "kirill" ? "uz-Cyrl" : "uz-Latn"} className={font}>
      <body>
        {children}
        <Tracking />
      </body>
    </html>
  );
}
