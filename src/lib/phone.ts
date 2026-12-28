/** Istalgan ko'rinishdagi raqamni +998XXXXXXXXX ga keltiradi, noto'g'ri bo'lsa null. */
export function normalizePhone(input: string): string | null {
  let d = input.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("998")) d = d.slice(3);
  else if (d.length === 10 && d.startsWith("0")) d = d.slice(1);
  return d.length === 9 ? `+998${d}` : null;
}
