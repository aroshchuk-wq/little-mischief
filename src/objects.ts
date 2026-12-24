import { spots, items } from "./data/items";
import { room } from "./data/rooms";
import type { World } from "./state";
export function hit(g: World, x: number, y: number) {
  return spots.find(
    (s) =>
      Math.abs(s.x - x) < s.w / 2 &&
      Math.abs(s.y - y) < s.h / 2 &&
      (s.item === undefined || !g.taken.has(s.item)),
  );
}
export function interact(g: World) {
  const p = g.p,
    s = p.pending;
  if (!s) return;
  p.pending = undefined;
  const { task: i, need, item } = s,
    inv = p.inv;
  if (s.hide) {
    p.hidden = true;
    inv.selected = -1;
    g.notice("В укрытии • нажми на пол, чтобы выйти");
    return;
  }
  if (item !== undefined && !g.taken.has(item)) {
    g.taken.add(item);
    inv.bag.push(item);
    inv.selected = -1;
    p.grin = 0.6;
    g.fx("grab");
    g.notice("В кармане — " + items[item]);
    if (i === 1) g.q.armed.add(1);
    return;
  }
  if (i === undefined) return;
  if (g.q.done.has(i) || g.q.armed.has(i)) return g.notice("Уже готово!");
  if (need !== undefined && inv.selected !== need)
    return g.notice("Выбери в кармане — " + items[need]);
  if (i === 7 && room(g.b) === "Кабинет")
    return g.notice("Сначала дождись ухода Бориса");
  if (i === 2 && g.b.mode !== "wc") return g.notice("Дождись Бориса в туалете");
  if (need !== undefined) inv.use(need);
  g.q.armed.add(i);
  p.grin = 0.95;
  g.fx("giggle");
  if (i === 5) g.q.alarm = g.time + 15;
  if (i === 2) g.b.lock(g);
  g.notice(i === 5 ? "До звонка 15 секунд" : "Готово! Теперь ждём…");
}
