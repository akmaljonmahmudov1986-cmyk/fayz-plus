/** Matn bir marta, lotinda yoziladi. Kirill varianti shu yerda avtomatik hosil qilinadi. */
export type Script = "kirill" | "lotin";

const DI: Record<string, string> = { "o'": "ў", "g'": "ғ", sh: "ш", ch: "ч", ts: "ц", ya: "я", yo: "ё", yu: "ю", ye: "е" };
const MONO: Record<string, string> = {
  a: "а", b: "б", c: "с", d: "д", e: "е", f: "ф", g: "г", h: "ҳ", i: "и", j: "ж", k: "к", l: "л", m: "м", n: "н", o: "о",
  p: "п", q: "қ", r: "р", s: "с", t: "т", u: "у", v: "в", x: "х", y: "й", z: "з", "'": "ъ",
};
const WORDS: [RegExp, string][] = [[/Fayz Plus/g, "Файз Плюс"], [/Meta Pixel/g, "Meta Pixel"]];
const VOWEL = /[aeiou']/;

function toCyrillic(src: string): string {
  let out = "";
  for (let i = 0; i < src.length; ) {
    const two = src.slice(i, i + 2);
    const low = two.toLowerCase();
    // "yo'" = й + ў, "yo" = ё
    const di = low === "yo" && src[i + 2] === "'" ? undefined : DI[low];
    const ch = src[i];
    if (di) {
      out += ch === ch.toLowerCase() ? di : di.toUpperCase();
      i += 2;
      continue;
    }
    const l = ch.toLowerCase();
    let c = MONO[l];
    if (l === "e") {
      const prev = src[i - 1]?.toLowerCase() ?? " ";
      if (!/[a-z']/.test(prev) || VOWEL.test(prev)) c = "э";
    }
    out += c ? (ch === l ? c : c.toUpperCase()) : ch;
    i++;
  }
  return out;
}

export function write(text: string, script: Script): string {
  if (script === "lotin") return text.replace(/([oOgG])'/g, "$1\u02bb").replace(/'/g, "\u2019");
  let rest = text;
  const keep: string[] = [];
  for (const [re, to] of WORDS) rest = rest.replace(re, () => `\u0000${keep.push(to) - 1}\u0000`);
  return toCyrillic(rest).replace(/\u0000(\d+)\u0000/g, (_, n) => keep[Number(n)]);
}

export const home: Record<Script, string> = { kirill: "/", lotin: "/lotin" };
export const privacy: Record<Script, string> = { kirill: "/maxfiylik", lotin: "/lotin/maxfiylik" };
