// Manba: IT Park ommaviy ofertasi va 589-son qaror nizomi (2027-yil 1-yanvar holati).
export const MIN_EXPORT = 35; // 2027-yil 1-yanvardan eng kam eksport ulushi, %

export const REVENUES = [
  { id: 0, label: '5 mlrd gacha' },
  { id: 1, label: '5–100 mlrd' },
  { id: 2, label: '100 mlrd dan ko‘p' },
];

/** Jami daromaddan oylik ajratma foizi. */
export function monthlyRate(revenue, exportShare) {
  if (revenue === 0 || exportShare >= MIN_EXPORT) return 1;
  return revenue === 1 ? 2 : 3;
}

/** @returns {{title: string, notes: string[], rate: number | null}} */
export function evaluate({ hasCompany, activity, revenue, exportShare }) {
  if (activity === 'none') {
    return {
      title: 'Bu faoliyat bilan rezident bo‘lib bo‘lmaydi',
      notes: ['Faoliyat 30 turdan biriga tushishi shart. Aralash biznes bo‘lsa, IT qismini alohida kompaniya qilish haqida yurist bilan gaplashing.'],
      rate: null,
    };
  }
  if (!hasCompany) {
    return {
      title: 'Avval kompaniya oching',
      notes: ['Maqom faqat yuridik shaxsga beriladi. IT Park yangi kompaniya ochish hujjatlarini tayyorlashda yordam beradi.'],
      rate: null,
    };
  }

  const notes = ['Biznes-reja tayyorlang: qaror shunga qarab chiqadi.'];
  if (revenue === 0) notes.push('Daromad 5 mlrd so‘mgacha, shuning uchun ajratma eksportga qaramaydi.');
  else if (exportShare >= MIN_EXPORT) notes.push(`Eksport ${MIN_EXPORT}% talabiga yetadi, ajratma eng past.`);
  else notes.push(`Eksport ${MIN_EXPORT}% dan past. Unga yetsangiz, ajratma 1% ga tushadi.`);

  if (exportShare === 0) notes.push('Eksport yo‘q: viloyat markazida soliq imtiyozi berilmasligi mumkin. Filialdan so‘rang.');
  if (exportShare > 50) notes.push('Eksport yarmidan ko‘p: soliq imtiyozi 2040-yilgacha, QQSdan tashqari.');
  if (activity === 'media') notes.push('Kibersport uchun xalqaro sertifikat, OAV uchun auditoriya mezonlari ham bor.');
  if (activity === 'edu') notes.push('Til kurslari IT ta’lim daromadining 40% idan oshmasin.');

  return { title: 'Ariza topshirsangiz bo‘ladi', notes, rate: monthlyRate(revenue, exportShare) };
}
