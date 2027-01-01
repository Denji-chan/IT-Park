// Saytdagi matnlar. O'zgartirish uchun faqat shu faylni tahrirlang.

export const LINKS = {
  portal: 'https://my.it-park.uz',
  office: 'https://www.it-park.uz/uz/itpark/residents/office-application',
  offer: 'https://www.it-park.uz/uz/itpark/residents/public-offer',
  requirements: 'https://www.it-park.uz/uz/itpark/residents/requirements',
  virtual: 'https://www.it-park.uz/uz/itpark/residents/list-residents',
  law: 'https://lex.uz/docs/-4422250',
};

export const NAV = [
  ['#qulaylik', 'Qulayliklar'],
  ['#talab', 'Talablar'],
  // ARXIV (Steps bo'limi bilan qaytadi): ['#ariza', 'Ariza'],
  ['#majburiyat', 'Majburiyatlar'],
  ['#savol', 'Savollar'],
];

// Hero: bitta ulkan so'z, o'rtasidagi harflar qisman bino orqasiga kiradi.
// `fit`: o'ng yarmining binodan chiqib turgan eni (em). Kichraytirilsa, so'z kattalashadi.
// `tuck`: [chap, o'ng] yarim bino ortiga necha em kiradi.
export const HERO = {
  title: 'Bugun startap, ertaga rezident. Nukusda IT Park rezidenti bo‘ling',
  top: 'Bugun startap, ertaga',
  word: ['Rezi', 'dent'],
  fit: 2.03,
  tuck: [0.126, 0.16],
  pivot: -0.09, // telefonda: (chap eni - o'ng eni) / 2, em
  cta: 'Ariza topshirish',
};

export const NUMBERS = [
  ['0%', 'Foyda solig‘i'],
  ['0%', 'Ijtimoiy soliq'],
  ['7,5%', 'Xodim daromad solig‘i'],
  ['1%+', 'IT Parkka oylik ajratma'],
];

// Qulayliklar: `id` blokning o'rni va rasmini belgilaydi (Perks.jsx, Perks.css). `term` qisqa shart.
export const PERKS = [
  {
    id: 'tax',
    title: 'Foyda solig‘i', // ulkan "0%" shu sarlavhadan oldin o'qiladi
    text: 'Ijtimoiy soliq ham 0%. Xodim daromad solig‘i 7,5%.',
    term: 'Viloyat markazida eksport qiladigan kompaniyalar uchun.',
  },
  {
    id: 'office',
    title: 'Ofis ijarasi arzonroq',
    text: 'Tez internet, uzluksiz tok, 24 soat qo‘riqlash.',
    term: 'Narxi va bo‘sh joylarni filialdan so‘rang.',
    link: [LINKS.office, 'Ijara arizasi'],
  },
  {
    id: 'virtual',
    title: 'Ofissiz ham yuridik manzil bor',
    text: 'Jamoa istalgan joydan ishlaydi.',
    term: 'Rahbar O‘zbekiston fuqarosi bo‘lishi kerak.',
  },
  {
    id: 'gear',
    title: 'Uskuna bojsiz keladi',
    text: 'O‘zbekistonda chiqmaydigan uskuna va dasturlar uchun.',
    term: 'Tasdiqlangan ro‘yxat bo‘yicha.',
  },
  {
    id: 'money',
    title: 'Chet elga valyutada to‘laysiz',
    text: 'Xorijiy ta’sischiga dividend, chet ellik xodimga maosh.',
    term: 'Eksport tushumidan.',
  },
  {
    id: 'talent',
    title: 'Chet ellik xodimga ruxsatnoma shart emas',
    text: 'Mehnat tasdiqnomasini olmasdan ishga olasiz.',
    term: 'IT-visa uchun tavsiya ham so‘rash mumkin.',
  },
];

// Rasmiy ijara arizasidagi maydon chegaralari, m²
export const AREAS = [30, 70, 200];

export const MUSTS = [
  ['Kompaniyangiz bor', 'O‘zbekistonda davlat ro‘yxatidan o‘tgan yuridik shaxs.'],
  ['Ishingiz ro‘yxatda', 'Quyidagi 30 faoliyat turidan kamida bittasi. Boshqa ish bilan shug‘ullanib bo‘lmaydi.'],
  ['Rejangiz tayyor', 'Biznes-rejada xizmat, hajm va daromad raqamlarda yozilgan. Ekspertlar shuni ko‘rib chiqadi.'],
];

// name/text: saytdagi qisqa nom va izoh. title: ro'yxat oynasidagi to'liq nom.
// Raqam: nizom 2-ilovasidagi tartib raqami
export const ACTIVITIES = [
  { id: 'soft', name: 'Dastur', text: 'Dastur va o‘yin yaratasiz, sotasiz', title: 'Dasturiy mahsulot', items: [[1, 'Dastur va o‘yin ishlab chiqish, sotish'], [2, 'Joriy etish, qo‘llab-quvvatlash, o‘rgatish'], [3, 'Dasturni takomillashtirish'], [6, 'O‘z dasturidan reklama va qo‘shimcha daromad'], [7, 'Avtomatlashtirilgan boshqaruv tizimi'], [10, 'O‘z dasturida so‘rov bo‘yicha axborot xizmati']] },
  { id: 'data', name: 'Ma’lumot', text: 'Baza, tahlil, audit, axborot himoyasi', title: 'Ma’lumot va konsalting', items: [[4, 'Ma’lumotlar bazasini yaratish, yuritish'], [5, 'Ma’lumotlarni qayta ishlash'], [8, 'Biznes-tahlil va IT maslahat'], [9, 'Axborot tizimlari auditi'], [15, 'Axborot himoyasi, elektron imzo'], [26, 'Data-markaz va co-location']] },
  { id: 'export', name: 'Autsorsing', text: 'Xorijiy mijozga xizmat ko‘rsatasiz', title: 'Eksport va autsorsing', items: [[11, 'Xorijiy mijozga biznes-jarayon autsorsingi'], [18, 'Axborot xizmatlari eksporti'], [23, 'Kamida ikki davlatda ishlaydigan eksportchi'], [24, 'Autsorsing eksporti va shu yo‘nalishda ta’lim'], [25, 'Bilim jarayonlari autsorsingi (KPO)']] },
  { id: 'hard', name: 'Qurilma', text: 'Elektronika, IoT, prototip, tadqiqot', title: 'Qurilma va tadqiqot', items: [[12, 'O‘zi yaratgan elektronika va material savdosi'], [13, 'Aloqa, radio va radar tizimlari'], [14, 'Yuqori texnologik qurilma, prototip'], [16, 'Aqlli qurilmalar tarmog‘i (IoT)'], [27, 'Ilmiy-tadqiqot va tajriba ishlari'], [28, 'Aerokosmik texnologiya']] },
  { id: 'media', name: 'Dizayn', text: 'Veb, 3D, multfilm, kibersport', title: 'Dizayn, o‘yin, media', items: [[19, 'Veb, grafika, 3D, interfeys va moushn-dizayn'], [20, 'Dasturda multfilm yaratish'], [22, 'Kibersport xizmatlari'], [30, 'Yirik onlayn OAV: 1 mln auditoriya, 25 xodim']] },
  { id: 'edu', name: 'Ta’lim', text: 'IT kurslar, startap va akselerator', title: 'Ta’lim va startap', items: [[17, 'IT ta’lim, jumladan onlayn'], [21, 'IT loyihalarga venchur mablag‘ va akseleratsiya'], [29, '“Raqamli startaplar” ishtirokchisi']] },
];

// from/days: 18 ish kunlik o'qda boshlanishi va davomiyligi
export const STEPS = [
  { from: 0, days: 3, time: '3 kun', title: 'Ariza qabul qilinadi', text: 'my.it-park.uz da biznes-reja bilan topshirasiz, direksiya uni ekspertlarga yuboradi.', side: 'right' },
  { from: 3, days: 10, time: '10 kungacha', title: 'Ekspert kengashi biznes-rejani ko‘radi', text: 'Sizni taqdimotga chaqirishi mumkin.', side: 'in' },
  { from: 13, days: 2, time: '15-kun', title: 'Direksiya qaror chiqaradi', text: 'Rad etilsa, sababi portalda yoziladi. Tuzatib, qayta topshirasiz.', side: 'left', tone: 'dark' },
  { from: 15, days: 3, time: '3 kun', title: 'Guvohnoma beriladi', text: 'Reyestrga yozuv kiritiladi. Soliq, bojxona va bankka xabar boradi.', side: 'left', tone: 'green' },
];
export const TOTAL_DAYS = 18;

export const DUTIES = [
  ['20-sana', 'Har oy ajratma', 'O‘tgan oy daromadidan 1% dan 3% gacha. Kechiksa, kuniga 0,4% penya, ko‘pi bilan qarzning yarmi.'],
  ['15-sana', 'Har chorak hisobot', 'Chorakdan keyingi oyda statistik va soliq hisoboti portalga yuklanadi.'],
  ['1-iyul', 'Har yil audit', 'Majburiy audit xulosasi yuboriladi. IT kurs o‘tkazsangiz, 15-fevralgacha alohida hisobot ham bor.'],
];

export const LOSS = [
  'Ro‘yxatda yo‘q faoliyat bilan shug‘ullanilsa',
  'Ajratma to‘lanmasa',
  'Hisobot yoki audit kechiksa, yolg‘on bo‘lsa',
  'Til kurslari daromadi IT ta’lim daromadining 40% idan oshsa',
  'Kompaniya bankrot deb topilsa',
  'Soliq yoki bojxona imtiyozi noto‘g‘ri ishlatilsa',
];

// [katta javob, savol, to'liq javob]. \n katta javobni ikki qatorga bo'ladi.
export const FAQ = [
  ['Filialdan\naniqlang', 'Nukusdagi kompaniya ham soliqdan ozodmi?', '2026-yil 3-dekabrda e’lon qilinishicha, poytaxt va viloyat markazlarida soliq imtiyozi faqat eksportga ishlaydigan IT kompaniyalarga qoladi, chekka tumandagi rezidentlar esa barcha soliqlardan ozod bo‘ladi. Nukusga qaysi qoida va qachondan qo‘llanishini filialdan aniqlang.'],
  ['35%', 'Eksport ulushi qancha bo‘lishi kerak?', '2027-yil 1-yanvardan kamida 35%. Bajarilsa, ajratma 1%. Bajarilmasa, yillik daromad 5–100 mlrd so‘m bo‘lganda 2%, undan oshganda 3%. Daromad 5 mlrd so‘mgacha bo‘lsa, har holda 1%.'],
  ['2028 yoki\n2040', 'Soliq imtiyozi qachon boshlanadi va qachongacha?', 'Kompaniya reyestrga kirgan oydan keyingi oyning 1-kunidan boshlanadi. Ofertada 2028-yil 1-yanvargacha deyilgan. Eksport daromadning yarmidan ko‘p bo‘lsa, 2040-yilgacha, QQSdan tashqari.'],
  ['3 yil\nmumkin emas', 'Bojsiz olib kelgan uskunani sotsam bo‘ladimi?', 'Uch yil davomida faqat o‘z ehtiyojingiz uchun ishlatasiz. Boshqa maqsadda ishlatilsa, imtiyoz summasi penya bilan undiriladi. Bojxona yig‘imi esa boshidan to‘lanadi.'],
  ['Onlayn\nariza', 'Virtual ofis qanday olinadi?', 'Shaxsiy kabinet orqali ariza berasiz. Shartnomadan keyin ta’sis hujjatidagi yuridik manzil o‘zgartiriladi. Kompaniya rahbari O‘zbekiston fuqarosi bo‘lishi kerak.'],
  ['Yo‘li bor', 'Startapman, biznes-rejam tayyor emas. Nima qilay?', '“Raqamli startaplar” dasturi ishtirokchisiga rezident maqomi umumiy talablarsiz, to‘g‘ridan-to‘g‘ri beriladi. Ajratma odatda 1%. Dasturdan chiqsangiz, maqom ham bekor bo‘ladi.'],
  ['Balki', 'Ofis ijarasi tekin bo‘lishi mumkinmi?', 'Hududdagi eksportchilar uchun “Zero Risk” dasturida bo‘sh joylarni tekin ijaraga berish muddati uch yilga uzaytirilishi e’lon qilingan. Nukus binosida joy borligini filial tasdiqlaydi.'],
  ['Ha', 'Maqomdan o‘zim voz kechsam bo‘ladimi?', 'Ha, yozma ariza berasiz. Soliq imtiyozi keyingi oyning 1-kunidan, bojxona imtiyozi darhol to‘xtaydi. To‘langan ajratma qaytarilmaydi.'],
];
