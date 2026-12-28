import type { Metadata } from "next";
import PrivacyPage from "@/components/PrivacyPage";
import { write } from "@/lib/script";

export const metadata: Metadata = {
  title: write("Maxfiylik siyosati", "kirill"),
  description: write("Fayz Plus saytida qoldirilgan ism va telefon raqamidan qanday foydalaniladi.", "kirill"),
  alternates: {
    canonical: "/maxfiylik",
    languages: { "uz-Cyrl": "/maxfiylik", "uz-Latn": "/lotin/maxfiylik" },
  },
};

export default function Page() {
  return <PrivacyPage script="kirill" />;
}
