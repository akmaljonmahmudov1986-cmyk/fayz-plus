/** Mijozlar keladigan davlatlar. `digits` - davlat kodidan keyingi raqamlar soni. */
export const countries = [
  { id: "uz", name: "O'zbekiston", dial: "998", digits: 9, example: "90 123 45 67", zone: /Tashkent|Samarkand/ },
  { id: "tj", name: "Tojikiston", dial: "992", digits: 9, example: "90 123 45 67", zone: /Dushanbe/ },
  { id: "kg", name: "Qirg'iziston", dial: "996", digits: 9, example: "700 12 34 56", zone: /Bishkek/ },
  { id: "tm", name: "Turkmaniston", dial: "993", digits: 8, example: "65 12 34 56", zone: /Ashgabat|Ashkhabad/ },
];
export type Country = (typeof countries)[number];

/** To'liq raqam (kodi bilan) qaysi davlatniki ekanini topadi. */
export function countryOf(phone: string): Country | undefined {
  const d = phone.replace(/\D/g, "");
  return countries.find((c) => d.startsWith(c.dial) && d.length === c.dial.length + c.digits);
}

/** Raqamni +<kod><raqam> ko'rinishiga keltiradi, noto'g'ri bo'lsa null. Kod yozilmagan bo'lsa tanlangan davlat kodi qo'yiladi. */
export function normalizePhone(input: string, country: Country): string | null {
  const international = /^\s*(\+|00)/.test(input);
  let d = input.replace(/\D/g, "");
  if (international) d = d.replace(/^00/, "");
  if (countryOf(d)) return `+${d}`;
  if (international) {
    const known = countries.some((c) => d.startsWith(c.dial));
    return !known && d.length >= 10 && d.length <= 15 ? `+${d}` : null;
  }
  // Mahalliy yozuvdagi boshlang'ich 0 yoki 8
  if (d.length === country.digits + 1 && /^[08]/.test(d)) d = d.slice(1);
  return d.length === country.digits ? `+${country.dial}${d}` : null;
}
