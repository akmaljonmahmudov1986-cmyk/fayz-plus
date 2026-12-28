"use client";
import { useEffect } from "react";
import { adsincProject, pixels } from "@/lib/clinic";
import { getSource } from "@/lib/source";

type Fbq = {
  (...a: unknown[]): void;
  callMethod?: (...a: unknown[]) => void;
  queue: unknown[][]; loaded: boolean; version: string; push: unknown;
};

function addScript(src: string, data: Record<string, string> = {}) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  Object.assign(s.dataset, data);
  document.head.appendChild(s);
}

/** Meta Pixel va reklama statistikasi sahifa chizilib bo'lgach yuklanadi, ochilishni sekinlashtirmaydi. */
export default function Tracking() {
  useEffect(() => {
    const w = window as unknown as { fbq?: Fbq; _fbq?: Fbq };
    if (w.fbq) return;
    const fbq = ((...a: unknown[]) => (fbq.callMethod ? fbq.callMethod(...a) : fbq.queue.push(a))) as Fbq;
    Object.assign(fbq, { queue: [], loaded: true, version: "2.0", push: fbq });
    w.fbq = w._fbq = fbq;
    fbq("init", pixels.fayz);
    fbq("init", pixels.nevro);
    fbq("trackSingle", pixels[getSource()], "PageView");
    const load = () => {
      addScript("https://connect.facebook.net/en_US/fbevents.js");
      addScript("https://adsinc.uz/track.js", { project: adsincProject });
    };
    if (document.readyState === "complete") load();
    else addEventListener("load", load, { once: true });
  }, []);
  return null;
}
