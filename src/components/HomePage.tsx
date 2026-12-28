import LeadForm, { type FormText } from "@/components/LeadForm";
import { clinic, conditions, faq, formConditions, formConditionDirs, formatPhone, photos, services, steps } from "@/lib/clinic";
import { countries } from "@/lib/phone";
import { home, privacy, write, type Script } from "@/lib/script";

const formText: FormText = {
  name: "Ismingiz",
  phone: "Telefon raqamingiz",
  country: "Davlat kodi",
  condition: "Qanday kasallik bo'yicha murojaat qilmoqchisiz?",
  choose: "Tanlang",
  other: "Boshqa kasallik",
  otherHint: "Nima bezovta qilyapti?",
  submit: "Ko'rikka yozilish",
  sending: "Yuborilmoqda...",
  nameErr: "Ismingizni yozing",
  phoneErr: "Raqamni to'liq yozing:",
  failed: "Ariza yuborilmadi. Qayta urinib ko'ring yoki",
  call: "qo'ng'iroq qiling",
  consent: "Tugmani bosib, shaxsiy ma'lumotlaringizdan foydalanishga rozilik bildirasiz.",
  privacy: "Maxfiylik siyosati",
  doneTitle: "Arizangiz qabul qilindi",
  doneText: "Ko'rik vaqtini kelishish uchun sizga qo'ng'iroq qilamiz.",
};

export default function HomePage({ script }: { script: Script }) {
  const t = (s: string) => write(s, script);
  const { phone, phone2, telegram, instagram, address, geo, hours, doctors, reviews, license } = clinic;
  const other: Script = script === "kirill" ? "lotin" : "kirill";
  const tel = `tel:${phone}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${clinic.url}/#clinic`,
        name: clinic.name,
        alternateName: [clinic.legalName, "Файз Плюс"],
        url: clinic.url,
        logo: `${clinic.url}/logo.webp`,
        image: `${clinic.url}/foto/klinika-960.webp`,
        telephone: [phone, phone2],
        email: clinic.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: t(address.street),
          addressRegion: t(address.region),
          addressCountry: "UZ",
        },
        geo: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng },
        hasMap: clinic.mapUrl,
        areaServed: countries.map((c) => ({ "@type": "Country", name: t(c.name) })),
        ...(hours.length && { openingHours: hours.map((h) => h.schema) }),
        employee: doctors.map((d) => ({ "@type": "Person", name: t(d.name) })),
        sameAs: [`https://www.instagram.com/${instagram}/`, `https://t.me/${telegram}`],
      },
      {
        "@type": "MedicalWebPage",
        url: clinic.url + home[script],
        name: t("Umurtqa va nerv kasalliklarini davolash"),
        inLanguage: script === "kirill" ? "uz-Cyrl" : "uz-Latn",
        about: conditions.map((c) => ({ "@type": "MedicalCondition", name: t(c.name) })),
        publisher: { "@id": `${clinic.url}/#clinic` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: t(f.q),
          acceptedAnswer: { "@type": "Answer", text: t(f.a) },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="top">
        <div className="wrap bar">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.webp" width={186} height={38} alt={t("Fayz Plus klinikasi")} />
          <a className="lang" href={home[other]} hrefLang={other === "kirill" ? "uz-Cyrl" : "uz-Latn"}>
            {other === "kirill" ? "Кирилл" : "Lotin"}
          </a>
          <a className="call" href={tel}>{formatPhone(phone)}</a>
        </div>
      </header>

      <main>
        <section className="hero">
          <picture>
            <source type="image/avif" srcSet="/foto/bosh-640.avif 640w, /foto/bosh-1100.avif 1100w" sizes="(min-width: 760px) 58vw, 100vw" />
            <img src="/foto/bosh-1100.webp" width={1100} height={733} fetchPriority="high" alt={t("Ekranda umurtqa pog'onasi tasviri, orqada operatsiya")} />
          </picture>
          <div className="wrap">
            <div className="say">
              <h1>{t("Umurtqa va nerv kasalliklarini davolash")}</h1>
              <p className="lead">{t("Grija, bel va bo'yin og'rig'i, yuzdagi nerv og'rig'i. O'zingizni yoki yaqiningizni shifokor ko'rigiga yozdiring.")}</p>
              <div className="acts">
                <a className="btn light" href="#yozilish">{t("Ko'rikka yozilish")}</a>
                <a className="btn line" href={tel}>{t("Qo'ng'iroq qilish")}</a>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <h2>{t("Sizni nima bezovta qilyapti?")}</h2>
            <div className="ills">
              {conditions.map((c) => (
                <article key={c.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} width={800} height={600} loading="lazy" decoding="async" alt={t(c.name)} />
                  <h3>{t(c.name)}</h3>
                  <p>{t(c.text)}</p>
                  <ul>{c.signs.map((x) => <li key={x}>{t(x)}</li>)}</ul>
                </article>
              ))}
            </div>
            <div className="warn">
              <h3>{t("Bu belgilarda shoshilinch tibbiy yordam kerak")}</h3>
              <p>{t("Yuz to'satdan qiyshaysa, qo'l yoki oyoq birdan bo'shashsa, nutq buzilsa. Bel og'rig'i bilan birga siydik yoki najasni tuta olmay qolsangiz.")}</p>
            </div>
          </div>
        </section>

        <section className="tint">
          <div className="wrap two">
            <h2>{t("Qanday yordam beramiz")}</h2>
            <dl className="list">
              {services.map((s) => <div key={s.name}><dt>{t(s.name)}</dt><dd>{t(s.text)}</dd></div>)}
            </dl>
          </div>
        </section>

        <section>
          <div className="wrap">
            <h2>{t("Kim davolaydi va qayerda")}</h2>
            <div className="team">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="big" src={photos[1].src} width={800} height={600} loading="lazy" decoding="async" alt={t(photos[1].alt)} />
              <ul className="docs">
                {doctors.map((d) => <li key={d.name}><b>{t(d.name)}</b><span>{t(d.role ?? "Shifokor")}</span></li>)}
              </ul>
              {[photos[0], photos[2]].map((f) => (
                <figure key={f.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.src} width={f.w} height={f.h} loading="lazy" decoding="async" alt={t(f.alt)} />
                  <figcaption>{t(f.caption)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {reviews.length > 0 && (
          <section>
            <div className="wrap">
              <h2>{t("Bemorlarimiz fikri")}</h2>
              <div className="quotes">
                {reviews.map((r) => <blockquote key={r.name + r.text}><p>{r.text}</p><footer>{r.name}</footer></blockquote>)}
              </div>
            </div>
          </section>
        )}

        <section className="price">
          <div className="wrap two">
            <h2>{t("Davolash qancha turadi?")}</h2>
            <div>
              <p>{t("Narx tashxis va davolash usuliga bog'liq, shuning uchun uni telefonda aytamiz. MRT tasvirlaringiz bo'lsa, qo'ng'iroqda ayting. Kelishdan oldin narxga nimalar kirishini so'rab oling.")}</p>
              <div className="acts"><a className="btn dark" href="#yozilish">{t("Narxni bilish")}</a></div>
            </div>
          </div>
        </section>

        <section className="book" id="yozilish">
          <div className="wrap split">
            <h2>{t("Ko'rikka yozilish")}</h2>
            <LeadForm
              conditions={formConditions.map(t)}
              conditionDirs={formConditionDirs}
              countryNames={Object.fromEntries(countries.map((c) => [c.id, t(c.name)]))}
              text={Object.fromEntries(Object.entries(formText).map(([k, v]) => [k, t(v)])) as FormText}
              phone={phone}
              privacyUrl={privacy[script]}
            />
            <div>
              <ol className="steps">
                {steps.map((s) => <li key={s.title}><h3>{t(s.title)}</h3><p>{t(s.text)}</p></li>)}
              </ol>
              <div className="abroad">
                <h3>{t("Boshqa davlatdan kelasizmi?")}</h3>
                <p>{t("Tojikiston, Qirg'iziston va Turkmanistondan ham yozilishingiz mumkin. Formada davlat kodini tanlang yoki")} <a href={`https://t.me/${telegram}`}>{t("Telegramda yozing")}</a>. {t("Kelish vaqtini oldindan kelishamiz.")}</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap two">
            <h2>{t("Ko'p so'raladigan savollar")}</h2>
            <div className="faq">
              {faq.map((f, i) => <details key={f.q} open={i === 0}><summary>{t(f.q)}</summary><p>{t(f.a)}</p></details>)}
            </div>
          </div>
        </section>

        <section className="place" id="manzil">
          <picture>
            <source type="image/avif" srcSet="/foto/klinika-640.avif 640w, /foto/klinika-960.avif 960w" sizes="(min-width: 760px) 50vw, 100vw" />
            <img src="/foto/klinika-960.webp" width={960} height={640} loading="lazy" decoding="async" alt={t("Fayz Plus klinikasi binosi")} />
          </picture>
          <address>
            <h2>{t("Manzil va aloqa")}</h2>
            <p>{t(`${address.region}, ${address.street}.`)}<br />{t(`Mo'ljal: ${address.landmark}.`)}</p>
            {hours.map((h) => <p key={h.days}>{t(h.days)}: {h.time}</p>)}
            <p>
              <a className="num" href={tel}>{formatPhone(phone)}</a>
              <a className="num" href={`tel:${phone2}`}>{formatPhone(phone2)}</a>
            </p>
            <div className="acts">
              <a className="btn" href={clinic.mapUrl}>{t("Xaritada ochish")}</a>
              <a className="btn ghost" href={`https://t.me/${telegram}`}>{t("Telegramda yozish")}</a>
            </div>
          </address>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p><b>{t(clinic.name)}</b>. {t("Endoskopik jarrohlik va neyrojarrohlik markazi")}{license && `. ${t("Litsenziya")}: ${license}`}</p>
          <p className="links">
            <a href={tel}>{formatPhone(phone)}</a>
            <a href={`tel:${phone2}`}>{formatPhone(phone2)}</a>
            <a href={`https://www.instagram.com/${instagram}/`}>Instagram</a>
            <a href={`https://t.me/${telegram}`}>Telegram</a>
            <a href={privacy[script]}>{t("Maxfiylik siyosati")}</a>
          </p>
          <p>{t("Saytdagi ma'lumot shifokor ko'rigi o'rnini bosmaydi.")}</p>
        </div>
      </footer>

      <div className="sticky">
        <a className="btn ghost" href={tel}>{t("Qo'ng'iroq")}</a>
        <a className="btn" href="#yozilish">{t("Yozilish")}</a>
      </div>
    </>
  );
}
