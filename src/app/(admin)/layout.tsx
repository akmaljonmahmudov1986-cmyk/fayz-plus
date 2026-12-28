import type { Metadata } from "next";

// Reklama piksellari bu yerda ataylab yo'q: admin manzilida parol bor, u tashqi xizmatlarga ketmasligi kerak.
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
