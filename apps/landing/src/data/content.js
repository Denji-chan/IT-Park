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
  ['#ariza', 'Ariza'],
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

export const PERKS = [
  {
    title: 'Soliq imtiyozi',
    short: '0% foyda solig‘i',
    text: 'Rezident barcha turdagi soliqlar va ijtimoiy soliqdan ozod. Xodim daromad solig‘i qat’iy 7,5%.',
    points: [
      'Ofertadagi muddat: 2028-yil 1-yanvargacha.',
      'Eksport daromadning yarmidan ko‘p bo‘lsa: 2040-yilgacha, QQSdan tashqari.',
      'Imtiyoz reyestrga kirgan oydan keyingi oyning 1-kunidan ishlaydi.',
    ],
  },
  {
    title: 'Bojsiz uskuna',
    short: 'o‘z ehtiyoji uchun',
    text: 'O‘zbekistonda ishlab chiqarilmaydigan uskuna, butlovchi qism va dasturlarni tasdiqlangan ro‘yxat bo‘yicha bojxona to‘lovisiz olib kirasiz. Bojxona yig‘imi to‘lanadi.',
    points: ['Uch yil ichida boshqa maqsadda ishlatilsa, imtiyoz summasi penya bilan undiriladi.'],
  },
  {
    title: 'Valyutada to‘lov',
    short: 'eksport tushumidan',
    text: 'Xorijiy ta’sischiga dividend, chet ellik mutaxassisga ish haqini valyutada, xalqaro kartaga o‘tkazasiz.',
    points: ['Onlayn do‘konlar orqali eksport uchun alohida shartnoma kerak emas.'],
  },
  {
    title: 'Chet ellik mutaxassis',
    short: 'ruxsatnomasiz',
    text: 'Chet ellik mutaxassisni mehnat faoliyati uchun tasdiqnoma olmasdan ishga olasiz.',
    points: ['Ta’sischi va mutaxassislar IT-visa uchun tavsiya so‘rashi mumkin.'],
  },
  {
    title: 'Virtual ofis',
    short: 'manzil bor, ijara yo‘q',
    text: 'Kompaniyaga yuridik manzil beriladi, jamoa esa xohlagan joyidan ishlaydi. Ariza shaxsiy kabinet orqali topshiriladi.',
    points: [
      'Shart: kompaniya rahbari O‘zbekiston fuqarosi bo‘lishi kerak.',
      'Shartnomadan keyin ta’sis hujjatidagi manzil o‘zgartiriladi.',
    ],
  },
  {
    title: 'Ofis ijarasi',
    short: 'arzonlashtirilgan narx',
    text: 'Tez internet, uzluksiz elektr va 24 soatlik qo‘riqlash bilan ofis. Arizada kerakli maydonni tanlaysiz:',
    areas: ['0–30 m²', '30–70 m²', '70–200 m²', '200 m² dan katta'],
    after: 'Narx va bo‘sh joylar ochiq e’lon qilinmagan, Nukus filialidan so‘rang.',
    link: [LINKS.office, 'Ijara arizasini ochish'],
  },
];

export const MUSTS = [
  ['Yuridik shaxs', 'Kompaniya O‘zbekistonda davlat ro‘yxatidan o‘tgan.'],
  ['Ruxsat etilgan faoliyat', 'Nizomning 2-ilovasidagi ro‘yxatda bor. Boshqa ish bilan shug‘ullanib bo‘lmaydi.'],
  ['Asosli biznes-reja', 'Xizmatlar, hajm, daromad modeli va kutilayotgan natija raqamlarda.'],
];

// Raqam: nizom 2-ilovasidagi tartib raqami
export const ACTIVITIES = [
  { id: 'soft', title: 'Dasturiy mahsulot', items: [[1, 'Dastur va o‘yin ishlab chiqish, sotish'], [2, 'Joriy etish, qo‘llab-quvvatlash, o‘rgatish'], [3, 'Dasturni takomillashtirish'], [6, 'O‘z dasturidan reklama va qo‘shimcha daromad'], [7, 'Avtomatlashtirilgan boshqaruv tizimi'], [10, 'O‘z dasturida so‘rov bo‘yicha axborot xizmati']] },
  { id: 'data', title: 'Ma’lumot va konsalting', items: [[4, 'Ma’lumotlar bazasini yaratish, yuritish'], [5, 'Ma’lumotlarni qayta ishlash'], [8, 'Biznes-tahlil va IT maslahat'], [9, 'Axborot tizimlari auditi'], [15, 'Axborot himoyasi, elektron imzo'], [26, 'Data-markaz va co-location']] },
  { id: 'export', title: 'Eksport va autsorsing', items: [[11, 'Xorijiy mijozga biznes-jarayon autsorsingi'], [18, 'Axborot xizmatlari eksporti'], [23, 'Kamida ikki davlatda ishlaydigan eksportchi'], [24, 'Autsorsing eksporti va shu yo‘nalishda ta’lim'], [25, 'Bilim jarayonlari autsorsingi (KPO)']] },
  { id: 'hard', title: 'Qurilma va tadqiqot', items: [[12, 'O‘zi yaratgan elektronika va material savdosi'], [13, 'Aloqa, radio va radar tizimlari'], [14, 'Yuqori texnologik qurilma, prototip'], [16, 'Aqlli qurilmalar tarmog‘i (IoT)'], [27, 'Ilmiy-tadqiqot va tajriba ishlari'], [28, 'Aerokosmik texnologiya']] },
  { id: 'media', title: 'Dizayn, o‘yin, media', items: [[19, 'Veb, grafika, 3D, interfeys va moushn-dizayn'], [20, 'Dasturda multfilm yaratish'], [22, 'Kibersport xizmatlari'], [30, 'Yirik onlayn OAV: 1 mln auditoriya, 25 xodim']] },
  { id: 'edu', title: 'Ta’lim va startap', items: [[17, 'IT ta’lim, jumladan onlayn'], [21, 'IT loyihalarga venchur mablag‘ va akseleratsiya'], [29, '“Raqamli startaplar” ishtirokchisi']] },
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

export const FAQ = [
  ['Nukusdagi kompaniya ham soliqdan ozodmi?', '2026-yil 3-dekabrda e’lon qilinishicha, poytaxt va viloyat markazlarida soliq imtiyozi faqat eksportga ishlaydigan IT kompaniyalarga qoladi, chekka tumandagi rezidentlar esa barcha soliqlardan ozod bo‘ladi. Nukusga qaysi qoida va qachondan qo‘llanishini filialdan aniqlang.'],
  ['Eksport ulushi qancha bo‘lishi kerak?', '2027-yil 1-yanvardan kamida 35%. Bajarilsa, ajratma 1%. Bajarilmasa, yillik daromad 5–100 mlrd so‘m bo‘lganda 2%, undan oshganda 3%. Daromad 5 mlrd so‘mgacha bo‘lsa, har holda 1%.'],
  ['Startapman, biznes-rejam tayyor emas. Nima qilay?', '“Raqamli startaplar” dasturi ishtirokchisiga rezident maqomi umumiy talablarsiz, to‘g‘ridan-to‘g‘ri beriladi. Ajratma odatda 1%. Dasturdan chiqsangiz, maqom ham bekor bo‘ladi.'],
  ['Ofis ijarasi tekin bo‘lishi mumkinmi?', 'Hududdagi eksportchilar uchun “Zero Risk” dasturida bo‘sh joylarni tekin ijaraga berish muddati uch yilga uzaytirilishi e’lon qilingan. Nukus binosida joy borligini filial tasdiqlaydi.'],
  ['Maqomdan o‘zim voz kechsam bo‘ladimi?', 'Ha, yozma ariza berasiz. Soliq imtiyozi keyingi oyning 1-kunidan, bojxona imtiyozi darhol to‘xtaydi. To‘langan ajratma qaytarilmaydi.'],
];
