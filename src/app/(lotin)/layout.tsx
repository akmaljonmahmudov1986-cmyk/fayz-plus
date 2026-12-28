import { Onest } from "next/font/google";
import Shell, { siteMetadata } from "@/components/Shell";

const font = Onest({ subsets: ["latin"], display: "optional", variable: "--font" });
export const metadata = siteMetadata("lotin");
export const viewport = { themeColor: "#ffffff" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell script="lotin" font={font.variable}>{children}</Shell>;
}
