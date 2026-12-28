import { pixels } from "@/lib/clinic";

export type Source = keyof typeof pixels;

/** Reklama havolasidagi ?src=nevro | fayz shu tashrif davomida eslab qolinadi. */
export function getSource(): Source {
  try {
    const q = new URLSearchParams(location.search).get("src");
    if (q === "nevro" || q === "fayz") sessionStorage.setItem("fp_src", q);
    return sessionStorage.getItem("fp_src") === "nevro" ? "nevro" : "fayz";
  } catch {
    return "fayz";
  }
}
