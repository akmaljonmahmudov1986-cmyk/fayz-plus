import { clinic, formatPhone } from "@/lib/clinic";
import { home, write, type Script } from "@/lib/script";

const parts = [
  ["Qanday ma'lumot olamiz", "Ariza formasida ismingiz, telefon raqamingiz va qanday kasallik bo'yicha murojaat qilayotganingizni so'raymiz. Kasallik haqidagi savolga javob berish ixtiyoriy, u faqat klinika operatorlariga boradi va Meta'ga yuborilmaydi. Ariza bilan birga qaysi sahifa va reklamadan kelganingiz ham yuboriladi."],
  ["Nima uchun kerak", "Siz bilan bog'lanish va ko'rik vaqtini kelishish uchun."],
  ["Reklama o'lchovi", "Saytda Meta Pixel va reklama statistikasi xizmati ishlaydi. Ular sahifa ochilgani va ariza yuborilganini cookie yordamida qayd etadi. Ariza yuborganingizda ismingiz va telefon raqamingiz shifrlangan (xeshlangan) holda, IP manzilingiz va brauzeringiz turi bilan birga Meta kompaniyasiga ham yuboriladi. Bu qaysi reklama foyda berganini bilish uchun kerak."],
  ["Ma'lumotni o'chirish", "Ma'lumotingizni o'chirishni istasangiz, quyidagi raqamga qo'ng'iroq qiling yoki elektron pochtaga yozing."],
];

export default function PrivacyPage({ script }: { script: Script }) {
  const t = (s: string) => write(s, script);
  return (
    <main className="wrap legal">
      <p><a href={home[script]}>← {t("Bosh sahifa")}</a></p>
      <h1>{t("Maxfiylik siyosati")}</h1>
      {parts.map(([h, p]) => <div key={h}><h2>{t(h)}</h2><p>{t(p)}</p></div>)}
      <p><a href={`tel:${clinic.phone}`}>{formatPhone(clinic.phone)}</a><br /><a href={`tel:${clinic.phone2}`}>{formatPhone(clinic.phone2)}</a><br /><a href={`mailto:${clinic.email}`}>{clinic.email}</a></p>
    </main>
  );
}
