import {
  C,
  images,
  box,
  label,
  icon,
  face,
  piece,
  gold,
  paper,
  ink,
} from "./art";
import { World } from "./state";
import { actors } from "./animations";
import { items, Spot, spots } from "./data/items";
import { tasks, chains } from "./data/pranks";
import { hit } from "./objects";
export function panel(c: C, g: World) {
  const { q, mode, p } = g,
    book = mode === "book",
    pause = mode === "pause";
  c.fillStyle = "#190c0aba";
  c.fillRect(0, 0, 1200, 675);
  box(
    c,
    book ? 105 : 340,
    book ? 27 : 128,
    book ? 990 : 520,
    book ? 622 : 419,
    paper,
    23,
    6,
  );
  label(
    c,
    book
      ? "Блокнот пакостей"
      : pause
        ? "Пауза"
        : mode === "win"
          ? "Воскресенье испорчено!"
          : "Борис победил!",
    600,
    book ? 70 : 190,
    34,
  );
  if (book) {
    label(
      c,
      "Макс против Бориса Петровича   •   Доведи ярость хозяина до 100%",
      600,
      113,
      19,
    );
    tasks.forEach(([name, hint], i) => {
      const x = 155 + (i % 2) * 465,
        y = 162 + Math.floor(i / 2) * 83;
      label(
        c,
        (q.done.has(i) ? "✓ " : q.armed.has(i) ? "◷ " : i + 1 + ". ") + name,
        x,
        y,
        21,
        q.done.has(i) ? "#43822d" : "#ac391f",
        "left",
      );
      let words = hint.split(" "),
        line = "",
        dy = 24;
      for (const word of words) {
        if ((line + word).length > 45) {
          label(c, line, x, y + dy, 16, ink, "left");
          line = "";
          dy += 20;
        }
        line += word + " ";
      }
      label(c, line, x, y + dy, 16, ink, "left");
    });
    chains.forEach(([n, ids], i) =>
      label(
        c,
        (q.combo.awards.includes(n) ? "✓ " : "") +
          n +
          "   " +
          (ids.length ? ids.map((t) => t + 1).join(" + ") : "4 за минуту"),
        155 + (i % 2) * 465,
        493 + 30 * Math.floor(i / 2),
        17,
        "#296961",
        "left",
      ),
    );
    label(
      c,
      "Двойной клик — бег   •   Правая кнопка — отмена   •   Укрытия — шкаф, кровать и диван",
      600,
      556,
      16,
    );
  } else if (pause) {
    label(c, "Двойной клик — бежать", 600, 265, 23);
    label(c, "Подсказки — в блокноте справа внизу", 600, 310, 20);
    label(c, "Начать заново", 600, 384, 22, "#ac391f");
  } else {
    label(
      c,
      mode === "win"
        ? "★".repeat(p.lives) + "☆".repeat(3 - p.lives)
        : "Попался трижды",
      600,
      252,
      mode === "win" ? 48 : 24,
      "#e78c16",
      "center",
      2,
    );
    label(c, "Очки  " + q.score + "     Рекорд  " + g.record, 600, 319, 23);
    label(
      c,
      "Пакости  " + q.done.size + "/8     Лучшее комбо  ×" + q.combo.best,
      600,
      362,
      20,
    );
    label(
      c,
      q.combo.awards.join(" • "),
      600,
      400,
      q.combo.awards.length > 2 ? 12 : 16,
    );
  }
  const y = book ? 580 : 443;
  box(c, 461, y, 278, 51, "#8dc339", 20, 4);
  label(c, pause || book ? "Продолжить" : "Сыграть ещё", 600, y + 26, 24);
}
export function draw(c: C, g: World, x: number, y: number, mute: boolean) {
  const { p, q, b, time: t } = g;
  c.save();
  c.translate(0, 46);
  if (g.shake > 0) c.translate(Math.sin(90 * t) * 4, Math.cos(84 * t) * 3);
  c.drawImage(images.house, 0, 0, 1200, 600);
  if (g.taken.has(3)) piece(c, 327, 503, 18, 11, 291, 504, 36, 11);
  if (g.taken.has(5)) piece(c, 1088, 160, 12, 24, 1105, 160, 19, 24);
  for (const s of spots) {
    if (
      (s.item !== undefined && g.taken.has(s.item)) ||
      (s.task !== undefined && q.done.has(s.task) && !s.door)
    )
      continue;
    if (s.task !== undefined && q.armed.has(s.task) && s.task !== 5)
      label(c, "✓", s.x, s.y, 24, "#aff459", "center", 4);
    else if ((!s.hide && !s.door) || s.need === p.inv.selected) {
      const match = s.need === p.inv.selected,
        sz = match ? 29 : 16 + Math.sin(4 * t + s.x) * 2;
      label(
        c,
        "✦",
        s.x + s.w * 0.28,
        s.y - s.h * 0.27,
        sz,
        match ? "#baff59" : gold,
        "center",
        3,
      );
    }
  }
  const h = hit(g, x, y - 46);
  if (h) box(c, h.x - h.w / 2, h.y - h.h / 2, h.w, h.h, "#fff7894d", 9, 0);
  actors(c, g);
  c.restore();
  box(c, -4, -7, 1208, 55, "#48271c", 1);
  face(c, false, 36, 27, 51);
  for (let i = 0; i < 3; i++)
    label(
      c,
      "♥",
      87 + 34 * i,
      25,
      36,
      i < p.lives ? "#ff5442" : "#866555",
      "center",
      3,
    );
  label(c, "Очки  " + q.score, 367, 24, 22, gold);
  label(c, "Пакости  " + q.done.size + "/8", 541, 24, 21, paper);
  label(
    c,
    "КОМБО ×" + q.combo.mult,
    722,
    24,
    21 + Math.max(0, g.shake * 24),
    gold,
  );
  face(c, true, 861, 26, 52, q.rage, t);
  if (q.rage > 60)
    label(c, "≈     ≈", 861, 13 + Math.sin(14 * t) * 4, 20, paper);
  box(c, 897, 10, 166, 27, "#281513", 13);
  if (q.rage) box(c, 898, 11, (164 * q.rage) / 100, 25, "#ed4824", 12, 0);
  label(c, "Ярость " + q.rage + "%", 980, 25, 17, paper, "center", 2);
  for (let xx of [1105, 1166]) box(c, xx - 23, 4, 46, 38, gold, 12);
  label(c, "Ⅱ", 1166, 25, 23);
  c.fillStyle = ink;
  c.beginPath();
  c.moveTo(1091, 19);
  c.lineTo(1097, 19);
  c.lineTo(1105, 12);
  c.lineTo(1105, 34);
  c.lineTo(1097, 27);
  c.lineTo(1091, 27);
  c.fill();
  label(c, mute ? "×" : "))", 1115, 23, 17);
  box(c, -4, 612, 1208, 70, "#462619", 0);
  for (let i = 0; i < 8; i++) {
    const id = p.inv.bag[i],
      xx = 356 + i * 70;
    box(
      c,
      xx - 31,
      617,
      62,
      53,
      id === p.inv.selected ? "#a6d843" : "#d99d57",
      11,
    );
    if (id !== undefined) icon(c, id, xx, 644, 50);
  }
  icon(c, 6, 1150, 641, 62);
  label(c, "Блокнот", 1074, 645, 17, paper);
  label(
    c,
    p.hidden ? "В укрытии" : items[p.inv.selected] || "Карманы",
    109,
    645,
    22,
    gold,
  );
  if (g.until > t) {
    const w = g.msg.length * 10.6 + 46;
    box(c, 600 - w / 2, 562, w, 39, q.combo.mult > 1 ? gold : paper, 15);
    label(c, g.msg, 600, 582, 18);
    if (q.combo.mult > 1)
      for (let i = 0; i < 24; i++)
        label(
          c,
          "★",
          600 + Math.cos(i * 8) * (220 + 60 * Math.sin(t * 7)),
          572 + Math.sin(i * 8) * 47,
          17,
          gold,
          "center",
          2,
        );
  }
  const tip =
    y >= 612
      ? items[p.inv.bag[Math.floor((x - 321) / 70)]]
      : y > 48
        ? h?.label
        : "";
  if (tip) {
    const w = tip.length * 10 + 24,
      xx = Math.min(1199 - w / 2, Math.max(w / 2, x)),
      yy = Math.max(68, y - 36);
    box(c, xx - w / 2, yy - 16, w, 32, paper);
    label(c, tip, xx, yy, 16);
  }
  if (!["play", "ending"].includes(g.mode)) panel(c, g);
}
