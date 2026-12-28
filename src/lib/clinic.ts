/**
 * Klinika haqidagi barcha faktlar shu faylda.
 * null / bo'sh ro'yxat = hali tasdiqlanmagan: sahifada ko'rsatilmaydi.
 * Bu yerga faqat klinika tasdiqlagan ma'lumot yoziladi.
 */
export type Doctor = { name: string; role?: string; experience?: string; photo?: string };
export type Review = { name: string; text: string; source?: string };

export const clinic = {
  name: "Fayz Plus",
  legalName: "Fayz Plyus", // logotip va Google xaritadagi yozilishi
  url: "https://www.fayzplus.uz",
  phone: "+998905730083", // asosiy raqam: tugmalar shunga qo'ng'iroq qiladi
  phone2: "+998995170083",
  telegram: "fayz1717",
  instagram: "nevro_help",
  email: "fayzplus2025@gmail.com",
  address: {
    region: "Andijon viloyati",
    street: "Baliqchi tumani, Chinobod shaharchasi",
    landmark: "54-maktab",
  },
  geo: { lat: 40.8711914, lng: 71.9829296 },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Chinobod+Fayz+Plyus",
  // Sayt va Instagram'da ish vaqti har xil yozilgan. Aniqlangach shu yerga kiritiladi, masalan:
  // { days: "Dushanba-Juma", time: "09:00-16:00", schema: "Mo-Fr 09:00-16:00" }
  hours: [] as { days: string; time: string; schema: string }[],
  license: null as string | null,
  doctors: [
    { name: "Tursunov Madaminjon" },
    { name: "Raimjonov Xurshidbek" },
    { name: "Zokirjonov Muhammadyusuf" },
    { name: "Tursunov Furqatbek" },
  ] as Doctor[],
  reviews: [] as Review[],
};

/** Reklama hisoblari: ?src=nevro bilan kelganlar NEVRO pikseliga, qolganlar FAYZ pikseliga yoziladi. */
export const pixels = { fayz: "1862709324284094", nevro: "1531365638718394" };
export const facebookDomainVerification = "fxjj654ivuml1214q1aqa9w85tnq1d";
export const adsincProject = "cmuw9ajtm00wkx7assbu9rps6";

/** Klinikaning o'z rasmlari (asl nusxalari: KLINIKA.jpg, 31.jpg, 9.jpg, 35.jpg). */
export const photos = [
  { src: "/foto/operatsiya.webp", w: 800, h: 600, alt: "Fayz Plus operatsiya xonasi", caption: "Operatsiya xonasi" },
  { src: "/foto/jarroh.webp", w: 800, h: 600, alt: "Jarroh operatsiya vaqtida", caption: "Operatsiya vaqtida" },
  { src: "/foto/palata.webp", w: 800, h: 600, alt: "Bemorlar yotadigan palata", caption: "Bemorlar palatasi" },
];

/** Kasallik rasmlari klinikaning fayzplus.uz uchun tayyorlagan rasmlaridan qirqilgan. */
export const conditions = [
  {
    img: "/foto/grija.webp",
    dir: "umurtqa",
    name: "Grija (disk churrasi)",
    text: "Umurtqalar orasidagi disk bo'rtib, nervni siqadi.",
    signs: ["Bel og'rig'i oyoqqa beradi", "Bo'yin og'rig'i yelka va qo'lga beradi", "Qo'l yoki oyoq uvishadi, kuchsizlanadi"],
  },
  {
    img: "/foto/umurtqa.webp",
    dir: "umurtqa",
    name: "Umurtqa pog'onasi kasalliklari",
    text: "Umurtqa kanali torayishi (stenoz), skolioz, umurtqa jarohati va sinishi.",
    signs: ["Yurganda oyoq og'rib, o'tirganda yengillashadi", "Bel yoki bo'yin og'rig'i uzoq vaqt o'tmaydi", "Yiqilish yoki zarbadan keyin bel og'riydi"],
  },
  {
    img: "/foto/uch-shoxli-nerv.webp",
    dir: "nerv",
    name: "Uch shoxli nerv nevralgiyasi",
    text: "Yuzning bir tomoniga tok urgandek o'tkir og'riq kiradi.",
    signs: ["Gapirganda, chaynaganda yoki yuzga tekkanda boshlanadi", "Bir necha soniya tutib, yana qaytalanadi", "Tish shifokori sabab topmagan"],
  },
  {
    img: "/foto/yuz-spazmi.webp",
    dir: "boshqa",
    name: "Gemifatsial spazm",
    text: "Yuzning bir tomonidagi mushaklar o'z-o'zidan tortiladi.",
    signs: ["Ko'z atrofi pirpirab tortadi", "Yuzning bir tomoni tortiladi", "Charchaganda va asabiylashganda kuchayadi"],
  },
];

/** Formadagi tanlov. Javob Telegramga boradi, Meta'ga yuborilmaydi. */
export const formConditions = ["Bel yoki bo'yin og'rig'i", "Bosh og'rig'i", ...conditions.map((c) => c.name)];
/** Har bir tanlovning CRM'dagi yo'nalishi (formConditions bilan bir xil tartibda): umurtqa | nerv | boshqa. */
export const formConditionDirs = ["umurtqa", "boshqa", ...conditions.map((c) => c.dir)];

export const services = [
  { name: "Neyrojarrohlik", text: "Bosh miya, orqa miya va nerv kasalliklari bo'yicha ko'rik va operatsiyalar." },
  { name: "Endoskopik jarrohlik", text: "Kichik kesma orqali, kamera nazorati ostida bajariladigan operatsiyalar." },
  { name: "MRT va KT", text: "Tasvirlar yordamida og'riq sababini aniqlash." },
  { name: "Reabilitatsiya", text: "Operatsiyadan keyin tiklanish." },
];

/** Savollar mijozlarning Instagram izohlaridan olingan, javoblar umumiy tibbiy ma'lumot. */
export const faq = [
  {
    q: "Grija faqat operatsiya bilan davolanadimi?",
    a: "Yo'q. Ko'pchilikda og'riq dori va mashqlar bilan bir necha haftada kamayadi. Og'riq o'tmasa yoki qo'l-oyoq kuchsizlansa, shifokor operatsiyani ko'rib chiqadi.",
  },
  {
    q: "Yuzim og'riyapti: tishmi yoki nervmi?",
    a: "Tok urgandek, soniyalar davom etadigan va yengil tegishdan boshlanadigan og'riq ko'proq nervga o'xshaydi. Bitta tishda simillab uzoq turadigan, issiq yoki sovuqdan kuchayadigan og'riq ko'proq tishga o'xshaydi. Tashxisni shifokor qo'yadi.",
  },
  {
    q: "Uch shoxli nerv nimadan og'riydi?",
    a: "Ko'pincha miya asosidagi qon tomir nervga tegib, uni bosib turadi. Ba'zan sabab tarqoq skleroz yoki o'sma bo'ladi. Sababni bilish uchun odatda MRT qilinadi. Davolash odatda dori bilan boshlanadi.",
  },
  {
    q: "Davolangandan keyin og'riq qaytadimi?",
    a: "Har qanday usuldan keyin og'riq qaytishi mumkin, ehtimoli usulga va kasallik sababiga bog'liq. Ko'rikda shifokordan aynan sizning holatingiz haqida so'rang.",
  },
  {
    q: "Operatsiya narkoz bilan bo'ladimi?",
    a: "Og'riqsizlantirish turi operatsiya usuliga va sog'lig'ingizga bog'liq. Uni ko'rikdan keyin shifokor va anesteziolog tushuntiradi.",
  },
  {
    q: "Yoshi katta odamni ham davolash mumkinmi?",
    a: "Yoshning o'zi taqiq emas. Shifokor yurak, qon bosimi va boshqa kasalliklarni hisobga olib, mos usulni tanlaydi.",
  },
  {
    q: "Homiladorman, nima qilay?",
    a: "Dorini o'zingizcha boshlamang ham, to'xtatmang ham. Ariza yoki qo'ng'iroqda homiladorligingizni ayting va ginekologingiz bilan ham maslahatlashing.",
  },
  {
    q: "Ko'rikka nima olib kelish kerak?",
    a: "Oldingi MRT yoki KT tasvirlari, tahlillar, shifokor xulosalari va hozir ichayotgan dorilaringiz ro'yxatini.",
  },
];

export const steps = [
  { title: "Ariza qoldirasiz", text: "Ism va telefon raqamingizni yozasiz." },
  { title: "Biz qo'ng'iroq qilamiz", text: "Shikoyatingizni so'raymiz va ko'rik vaqtini kelishamiz." },
  { title: "Shifokor ko'rigi", text: "Shifokor tekshiradi va davolash yo'llarini tushuntiradi." },
];

export const formatPhone = (p: string) =>
  p.replace(/^\+998(\d{2})(\d{3})(\d{2})(\d{2})$/, "+998 $1 $2 $3 $4");
