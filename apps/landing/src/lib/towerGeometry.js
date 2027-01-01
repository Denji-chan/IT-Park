// Bino suratidagi 14 ta ofis qavatining qirralari. Koordinatalar tower-*.webp
// rasmining asl o'lchamida: x 430..914, y 0..756.
export const VIEW_BOX = '430 0 484 756';
const FLOORS = 14;

// t = 0 tom, t = 1 eng pastki qavat poli: chap qirra, burchak, o'ng qirra
const line = (t) => [
  [501, 142 + 415 * t],
  [604 - 3 * t, 98 + 491 * t],
  [843, 152 + 398 * t],
];
const str = (points) => points.map((p) => p.map((n) => n.toFixed(1)).join()).join(' ');

/** Pastdan `level` qavat yongan holat uchun clip va chiziq nuqtalari. */
export function litShape(level) {
  const top = line(1 - Math.min(level, FLOORS) / FLOORS);
  const bottom = line(1);
  // Deraza nuri devordan sal tashqariga chiqadi, shuning uchun yon tomonlar kengroq
  const pad = ([l, c, r]) => [[l[0] - 14, l[1]], c, [r[0] + 14, r[1]]];
  // Hammasi yonganda tom ustidagi nur ham ko'rinsin
  const lift = level >= FLOORS - 0.01 ? 12 : 0;
  const up = pad(top).map(([x, y]) => [x, y - lift]);
  return { clip: str([...up, ...pad(bottom).reverse()]), edge: str(top) };
}

export { FLOORS };
