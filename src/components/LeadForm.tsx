"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { pixels } from "@/lib/clinic";
import { countries, normalizePhone } from "@/lib/phone";
import { getSource } from "@/lib/source";

export type FormText = Record<
  "name" | "phone" | "country" | "condition" | "choose" | "other" | "otherHint" | "submit" | "sending" | "nameErr" | "phoneErr" | "failed" | "call" | "consent" | "privacy" | "doneTitle" | "doneText",
  string
>;
type Props = { text: FormText; conditions: string[]; conditionDirs?: string[]; countryNames: Record<string, string>; phone: string; privacyUrl: string };
type Status = "idle" | "sending" | "done" | "failed";
type Fbq = (...args: unknown[]) => void;

const cookie = (name: string) =>
  document.cookie.split("; ").find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1) ?? "";

/** Telefon vaqt mintaqasiga qarab davlat kodi oldindan tanlanadi. */
const noStore = () => () => {};
const guessCountry = () => {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  return (countries.find((c) => c.zone.test(zone)) ?? countries[0]).id;
};

export default function LeadForm({ text, conditions, conditionDirs = [], countryNames, phone, privacyUrl }: Props) {
  const guessed = useSyncExternalStore(noStore, guessCountry, () => countries[0].id);
  const [picked, setPicked] = useState("");
  const country = countries.find((c) => c.id === (picked || guessed)) ?? countries[0];
  const [condition, setCondition] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean }>({});
  const eventId = useRef("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const ism = String(data.get("name") ?? "").trim();
    const telefon = normalizePhone(String(data.get("phone") ?? ""), country);
    const izoh = [condition, String(data.get("details") ?? "").trim()].filter(Boolean).join(": ");
    setErrors({ name: ism.length < 2, phone: !telefon });
    if (ism.length < 2 || !telefon) {
      form.querySelector<HTMLInputElement>(ism.length < 2 ? "#name" : "#phone")?.focus();
      return;
    }
    setStatus("sending");
    // Qayta urinishda ham bitta raqam: Meta arizani ikki marta sanamaydi.
    eventId.current ||= `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const src = getSource();
    const ci = conditions.indexOf(condition);
    const yonalish = ci >= 0 ? conditionDirs[ci] ?? "" : condition === text.other ? "boshqa" : "";
    try {
      const r = await fetch("/api/navbat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ism, telefon, izoh, yonalish, src, eventId: eventId.current, fbp: cookie("_fbp"), fbc: cookie("_fbc"),
          pageUrl: location.href, website: data.get("website"),
        }),
      });
      const res = await r.json();
      if (!r.ok || !res.ok) throw new Error();
      setStatus("done");
      (window as unknown as { fbq?: Fbq }).fbq?.("trackSingle", pixels[src], "Lead", {}, { eventID: eventId.current });
    } catch {
      setStatus("failed");
    }
  }

  if (status === "done")
    return (
      <div className="form done" role="status">
        <h3>{text.doneTitle}</h3>
        <p>{text.doneText}</p>
      </div>
    );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div>
        <label htmlFor="name">{text.name}</label>
        <input id="name" name="name" autoComplete="name" maxLength={80}
          aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
        {errors.name && <p className="err" id="name-err">{text.nameErr}</p>}
      </div>
      <div>
        <label htmlFor="phone">{text.phone}</label>
        <div className="tel">
          <span className="dial">
            <span aria-hidden="true">+{country.dial}</span>
            <select aria-label={text.country} value={country.id} onChange={(e) => setPicked(e.target.value)}>
              {countries.map((c) => <option key={c.id} value={c.id}>{countryNames[c.id]} +{c.dial}</option>)}
            </select>
          </span>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={country.example}
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
        </div>
        {errors.phone && <p className="err" id="phone-err">{text.phoneErr} {country.example}</p>}
      </div>
      <div>
        <label htmlFor="condition">{text.condition}</label>
        <select id="condition" value={condition} onChange={(e) => setCondition(e.target.value)}>
          <option value="">{text.choose}</option>
          {conditions.map((c) => <option key={c}>{c}</option>)}
          <option>{text.other}</option>
        </select>
      </div>
      {condition === text.other && (
        <div>
          <label htmlFor="details">{text.otherHint}</label>
          <input id="details" name="details" maxLength={300} autoComplete="off" />
        </div>
      )}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" disabled={status === "sending"}>{status === "sending" ? text.sending : text.submit}</button>
      {status === "failed" && (
        <p className="err" role="alert">{text.failed} <a href={`tel:${phone}`}>{text.call}</a></p>
      )}
      <p className="note">{text.consent} <a href={privacyUrl}>{text.privacy}</a></p>
    </form>
  );
}
