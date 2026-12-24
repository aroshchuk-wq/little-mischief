export const items = [
  "Бурбуль",
  "Фиксатор",
  "Желе",
  "Пульт",
  "Подушка",
  "Бумага",
];
export type Spot = {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  item?: number;
  task?: number;
  need?: number;
  hide?: boolean;
  door?: boolean;
};
export const spots: Spot[] = [
  { label: "Пульт", x: 308, y: 510, w: 64, h: 39, item: 3 },
  { label: "Стакан", x: 233, y: 156, w: 40, h: 56, task: 0, need: 0 },
  { label: "Компьютер", x: 285, y: 132, w: 65, h: 54, task: 7 },
  { label: "Рабочее кресло", x: 323, y: 197, w: 75, h: 100, task: 4, need: 4 },
  { label: "Рулон бумаги", x: 1113, y: 172, w: 52, h: 55, item: 5, task: 1 },
  {
    label: "Дверь туалета",
    x: 979,
    y: 138,
    w: 76,
    h: 211,
    door: true,
    task: 2,
    need: 1,
  },
  { label: "Шкафчик • Бурбуль", x: 991, y: 334, w: 112, h: 92, item: 0 },
  { label: "Ящик • фиксатор", x: 905, y: 457, w: 78, h: 44, item: 1 },
  { label: "Банка желе", x: 995, y: 417, w: 57, h: 55, item: 2 },
  { label: "Холодильник", x: 821, y: 444, w: 92, h: 195, task: 3, need: 3 },
  { label: "Комод • подушка", x: 599, y: 204, w: 92, h: 74, item: 4 },
  { label: "Будильник", x: 874, y: 163, w: 52, h: 54, task: 5 },
  { label: "Тапочки", x: 822, y: 240, w: 77, h: 43, task: 6, need: 2 },
  {
    label: "Спрятаться за диваном",
    x: 280,
    y: 479,
    w: 287,
    h: 111,
    hide: true,
  },
  { label: "Залезть под кровать", x: 750, y: 196, w: 196, h: 79, hide: true },
  { label: "Спрятаться в шкафу", x: 97, y: 142, w: 113, h: 200, hide: true },
  { label: "Дверь кабинета", x: 479, y: 135, w: 91, h: 217, door: true },
  { label: "Лестница", x: 624, y: 415, w: 203, h: 230, door: true },
  { label: "Проход на кухню", x: 759, y: 461, w: 39, h: 182, door: true },
];
