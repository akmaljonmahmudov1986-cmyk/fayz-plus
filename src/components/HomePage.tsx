import LeadForm, { type FormText } from "@/components/LeadForm";
import { clinic, faq, formatPhone, photos, services, steps } from "@/lib/clinic";
import { home, privacy, write, type Script } from "@/lib/script";

const formText: FormText = {
  name: "Ismingiz",
  phone: "Telefon raqamingiz",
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
  const { phone, telegram, instagram, address, geo, hours, doctors, reviews, license } = clinic;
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
        telephone: phone,
        email: clinic.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: t(address.street),
          addressRegion: t(address.region),
          addressCountry: "UZ",
        },
        geo: { "@type": "GeoCoordinates", latitude: geo.lat, longitude: geo.lng },
        hasMap: clinic.mapUrl,
        ...(hours.length && { openingHours: hours.map((h) => h.schema) }),
        employee: doctors.map((d) => ({ "@type": "Person", name: t(d.name) })),
        sameAs: [`https://www.instagram.com/${instagram}/`, `https://t.me/${telegram}`],
      },
      {
        "@type": "MedicalWebPage",
        url: clinic.url + home[script],
        name: t("Uch shoxli nerv og'rig'ini davolash"),
        inLanguage: script === "kirill" ? "uz-Cyrl" : "uz-Latn",
        about: { "@type": "MedicalCondition", name: t("Uch shoxli nerv nevralgiyasi"), alternateName: "Trigeminal neuralgia" },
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
          <div className="wrap intro-grid">
            <div>
            <h1><em>{t("Uch shoxli nerv")}</em> {t("og'rig'ini davolash")}</h1>
            <p className="lead">{t("Yuzingizga tok urgandek og'riq kiradimi? O'zingizni yoki yaqiningizni shifokor ko'rigiga yozdiring.")}</p>
            <div className="acts">
              <a className="btn" href="#yozilish">{t("Ko'rikka yozilish")}</a>
              <a className="btn ghost" href={tel}>{t("Qo'ng'iroq qilish")}</a>
            </div>
            <p className="note">{t("Manzil: Andijon viloyati, Chinobod shaharchasi.")} <a href="#manzil">{t("Qanday boriladi")}</a></p>
            </div>
            <picture>
              <source type="image/avif" srcSet="/foto/klinika-640.avif 640w, /foto/klinika-960.avif 960w" sizes="(min-width: 760px) 480px, calc(100vw - 40px)" />
              <img className="photo" src="/foto/klinika-960.webp" width={960} height={640} fetchPriority="high" alt={t("Fayz Plus klinikasi binosi")} />
            </picture>
          </div>
        </section>

        <section className="wrap">
          <h2>{t("Shu belgilar tanishmi?")}</h2>
          <ul className="signs">
            <li>{t("Yuzning bir tomonida tok urgandek o'tkir og'riq")}</li>
            <li>{t("Gapirganda, chaynaganda yoki yuzga tekkanda og'riq boshlanishi")}</li>
            <li>{t("Og'riqdan qo'rqib ovqat yeya olmaslik, yuz yuvolmaslik")}</li>
            <li>{t("Og'riq bir necha soniya tutib, yana qaytalanishi")}</li>
          </ul>
          <p className="warn">{t("Yuz to'satdan qiyshaysa, qo'l yoki oyoq bo'shashsa, nutq buzilsa, kutmang: darhol 103 ga qo'ng'iroq qiling.")}</p>
        </section>

        <section className="tint">
          <div className="wrap">
            <h2>{t("Tishmi yoki nervmi?")}</h2>
            <p className="intro">{t("Ko'pchilik avval tish shifokoriga boradi, ba'zilar sog' tishini ham oldiradi. Farqini taxmin qilish mumkin, lekin tashxisni shifokor qo'yadi.")}</p>
            <div className="grid">
              <article>
                <h3>{t("Ko'proq nervga o'xshaydi")}</h3>
                <p>{t("Og'riq tok urgandek, soniyalar davom etadi. Gapirish, chaynash yoki yengil tegish uni boshlaydi. Tish shifokori sabab topmagan.")}</p>
              </article>
              <article>
                <h3>{t("Ko'proq tishga o'xshaydi")}</h3>
                <p>{t("Og'riq bitta tishda, simillab uzoq turadi. Issiq yoki sovuqdan kuchayadi, milk shishadi. Avval tish shifokoriga boring.")}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="wrap">
          <h2>{t("Davolash qancha turadi?")}</h2>
          <p className="intro">{t("Narx tashxis va davolash usuliga bog'liq, shuning uchun uni telefonda aytamiz. MRT tasvirlaringiz bo'lsa, qo'ng'iroqda ayting. Kelishdan oldin narxga nimalar kirishini so'rab oling.")}</p>
          <div className="acts"><a className="btn" href="#yozilish">{t("Narxni bilish")}</a></div>
        </section>

        <section className="tint">
          <div className="wrap">
            <h2>{t("Klinika yo'nalishlari")}</h2>
            <dl className="list">
              {services.map((s) => <div key={s.name}><dt>{t(s.name)}</dt><dd>{t(s.text)}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="wrap">
          <h2>{t("Shifokorlarimiz")}</h2>
          <ul className="docs">
            {doctors.map((d) => (
              <li key={d.name}><b>{t(d.name)}</b>{d.role && <span>{t(d.role)}</span>}</li>
            ))}
          </ul>
          <div className="photos">
            {photos.map((f) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={f.src} className="photo" src={f.src} width={f.w} height={f.h} loading="lazy" decoding="async" alt={t(f.alt)} />
            ))}
          </div>
        </section>

        {reviews.length > 0 && (
          <section className="wrap">
            <h2>{t("Bemorlarimiz fikri")}</h2>
            <div className="grid">
              {reviews.map((r) => <blockquote key={r.name + r.text}><p>{r.text}</p><footer>{r.name}</footer></blockquote>)}
            </div>
          </section>
        )}

        <section className="tint">
          <div className="wrap">
            <h2>{t("Ko'rikka qanday yozilasiz")}</h2>
            <ol className="steps">
              {steps.map((s) => <li key={s.title}><h3>{t(s.title)}</h3><p>{t(s.text)}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="book" id="yozilish">
          <div className="wrap split">
            <div>
              <h2>{t("Ko'rikka yozilish")}</h2>
              <p className="lead">{t("Raqamingizni qoldiring, ko'rik vaqtini qo'ng'iroqda kelishamiz.")}</p>
            </div>
            <LeadForm
              text={Object.fromEntries(Object.entries(formText).map(([k, v]) => [k, t(v)])) as FormText}
              phone={phone}
              privacyUrl={privacy[script]}
            />
          </div>
        </section>

        <section className="wrap">
          <h2>{t("Ko'p so'raladigan savollar")}</h2>
          {faq.map((f) => <details key={f.q}><summary>{t(f.q)}</summary><p>{t(f.a)}</p></details>)}
        </section>

        <section className="tint" id="manzil">
          <div className="wrap">
            <h2>{t("Manzil va aloqa")}</h2>
            <address>
              <p>{t(`${address.region}, ${address.street}.`)}<br />{t(`Mo'ljal: ${address.landmark}.`)}</p>
              {hours.map((h) => <p key={h.days}>{t(h.days)}: {h.time}</p>)}
              <div className="acts">
                <a className="btn" href={clinic.mapUrl}>{t("Xaritada ochish")}</a>
                <a className="btn ghost" href={`https://t.me/${telegram}`}>{t("Telegramda yozish")}</a>
              </div>
            </address>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p><b>{t(clinic.name)}</b>. {t("Endoskopik jarrohlik va neyrojarrohlik markazi")}{license && `. ${t("Litsenziya")}: ${license}`}</p>
          <p className="links">
            <a href={tel}>{formatPhone(phone)}</a>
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
