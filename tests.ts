import { World } from "./src/state";
import { spots } from "./src/data/items";
import { room } from "./src/data/rooms";
import { hit } from "./src/objects";
const log = (s: string) =>
  (document.querySelector("pre")!.textContent += s + "\n");
const check = (v: unknown, s: string) => {
  if (!v) throw Error(s);
  log("OK " + s);
};
let g = new World(() => {}, false);
let seen = new Set<string>();
function wait(test: () => boolean, limit = 120) {
  for (let f = 0; f < limit * 60; f++) {
    if (test()) return;
    g.tick(1 / 60);
    seen.add(room(g.p));
  }
  throw Error(
    [
      g.time,
      g.mode,
      g.p.x,
      g.p.y,
      g.b.mode,
      g.b.index,
      g.msg,
      Array.from(g.q.done),
    ].join(" / "),
  );
}
function click(i: number, item = -1) {
  if (item >= 0) g.p.inv.select(g.p.inv.bag.indexOf(item));
  const { x, y } = spots[i];
  g.p.order(x, y, true, hit(g, x, y));
  wait(() => !g.p.path.length);
}
function storm() {
  click(6);
  click(7);
  click(4);
  click(1, 0);
  click(15);
  check(g.p.hidden, "Шкаф");
  wait(() => g.b.mode === "wc");
  click(5, 1);
  wait(() => g.q.done.has(2));
  check(
    g.q.combo.awards.includes("Идеальный шторм") && g.q.combo.mult === 3,
    "Идеальный шторм",
  );
}
try {
  storm();
  check(seen.size === 6, "Маршрут " + Array.from(seen));
  click(8);
  click(12, 2);
  click(11);
  click(14);
  check(g.p.hidden, "Кровать");
  wait(() => g.q.done.has(6));
  check(g.q.combo.awards.includes("Утро не задалось"), "Утро не задалось");
  wait(() => g.mode === "win");
  check(g.q.rage === 100, "Победа");
  check(g.q.combo.awards.includes("Полный хаос"), "Полный хаос");
  g = new World(() => {}, false);
  click(10);
  click(3, 4);
  click(2);
  click(15);
  wait(() => g.q.done.has(7));
  check(
    g.q.combo.awards.includes("Рабочий понедельник"),
    "Рабочий понедельник",
  );
  wait(() => g.b.index === 4);
  click(0);
  click(9, 3);
  click(13);
  check(g.p.hidden, "Диван");
  wait(() => g.q.done.has(3));
  check(g.q.done.size === 3, "Нет сигнала");
  g = new World(() => {}, false);
  for (let life = 3; life > 0; life--) {
    g.p.order(1080, 565, true);
    wait(() => g.p.lives < life, 145);
  }
  check(!g.p.lives, "Обнаружение, погоня, проигрыш");
  g = new World(() => {}, false);
  check(g.p.lives === 3 && g.q.score === 0, "Новая игра");
  log("Готово");
} catch (e) {
  log(String(e));
  throw e;
}
