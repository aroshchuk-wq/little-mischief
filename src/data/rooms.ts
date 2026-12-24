export const top = 258,
  bottom = 565;
export const stairs = [
  { x: 504, y: top },
  { x: 728, y: bottom },
];
export type Point = { x: number; y: number };
export function room({ x, y }: Point) {
  if (y === top) return x < 470 ? "Кабинет" : x < 1020 ? "Спальня" : "Туалет";
  if (y === bottom) return x < 759 ? "Гостиная" : "Кухня";
  return "Лестница";
}
