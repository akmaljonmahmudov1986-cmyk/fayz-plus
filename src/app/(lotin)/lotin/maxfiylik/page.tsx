import type { Metadata } from "next";
import PrivacyPage from "@/components/PrivacyPage";
import { write } from "@/lib/script";

export const metadata: Metadata = {
  title: write("Maxfiylik siyosati", "lotin"),
  description: write("Fayz Plus saytida qoldirilgan ism va telefon raqamidan qanday foydalaniladi.", "lotin"),
  alternates: {
    canonical: "/lotin/maxfiylik",
    languages: { "uz-Cyrl": "/maxfiylik", "uz-Latn": "/lotin/maxfiylik" },
  },
};

export default function Page() {
  return <PrivacyPage script="lotin" />;
}
