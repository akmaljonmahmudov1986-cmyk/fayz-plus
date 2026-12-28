import { Onest } from "next/font/google";
import Shell, { siteMetadata } from "@/components/Shell";

const font = Onest({ subsets: ["cyrillic", "cyrillic-ext"], display: "optional", variable: "--font" });
export const metadata = siteMetadata("kirill");
export const viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell script="kirill" font={font.variable}>{children}</Shell>;
}
