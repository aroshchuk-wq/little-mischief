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
import { route } from "./data/route";
import { top, bottom } from "./data/rooms";
const frames = [
  [61, 0, 75, 196],
  [215, 1, 141, 196],
  [430, 10, 117, 185],
  [594, 7, 187, 172],
  [29, 201, 133, 199],
  [197, 200, 163, 200],
  [389, 205, 185, 195],
  [615, 194, 163, 188],
];
const poses = [
  [50, 0, 131, 192],
  [222, 30, 155, 162],
  [425, 0, 143, 193],
  [620, 0, 147, 193],
  [27, 201, 140, 199],
  [219, 201, 148, 199],
  [402, 201, 171, 199],
  [625, 201, 137, 199],
];
const sin = Math.sin;
function lines(c: C, x: number, y: number) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = ink;
  c.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    c.rotate(0.48);
    c.beginPath();
    c.moveTo(20, 0);
    c.lineTo(35, 0);
    c.stroke();
  }
  c.restore();
}
export function actors(c: C, g: World) {
  const { p, b, time: t, q } = g,
    r = b.mode === "react" ? b.reaction : -1,
    end = g.mode === "ending";
  const busy = b.mode === "idle" && !end;
  if (b.ringing || q.armed.has(5)) {
    label(
      c,
      b.ringing ? "ДЗЫНЬ!" : String(Math.ceil(q.alarm - t)),
      874,
      116 + sin(t * 22) * 3,
      19,
      gold,
      "center",
      5,
    );
    if (b.ringing) lines(c, 880, 135);
  }
  if (r === 7 || (q.done.has(7) && busy && b.index === 2)) {
    face(c, true, 285 + sin(t * 9) * 7, 132, 34, 90, t);
    box(c, 277 + sin(t * 9) * 7, 140, 8, 11, "#ff6167", 5, 1);
  }
  if (r === 3 && b.left < 1.6) {
    c.save();
    c.translate(284, 461);
    c.rotate((1.6 - b.left) * 4);
    piece(c, 140, 422, 287, 125, -144, -60);
    c.restore();
  }
  if ((busy && b.index === 0) || (end && !p.path.length)) {
    c.fillStyle = "rgba(121,222,255," + (0.35 + 0.1 * sin(t * 24)) + ")";
    c.fillRect(44, 423, 34, 49);
  }
  for (const a of [b, p]) {
    const npc = a === b;
    if (!npc && p.hidden) {
      label(c, "Тс-с…", p.x, p.y - 48, 17, paper, "center", 4);
      continue;
    }
    const moving = !!a.path.length && (!end || g.ending > 1.3),
      fast = npc ? end || ["rush", "chase", "alarm"].includes(b.mode) : p.run;
    const beat = t * (fast ? 21 : 13),
      step = sin(beat),
      bounce = moving ? Math.abs(step) * 7 : 0;
    const angry =
      npc &&
      (r >= 0 || ["locked", "wc", "fly"].includes(b.mode) || (end && !moving));
    const jump = angry
      ? r === 4
        ? Math.sin((Math.PI * (2.2 - b.left)) / 2.2) * 61
        : b.mode === "fly"
          ? sin((Math.PI * b.left) / 0.72) * 76
          : Math.abs(sin(t * 10)) * 10
      : 0;
    let idx = npc
      ? angry
        ? 7
        : moving
          ? fast
            ? 6
            : step > 0
              ? 5
              : 4
          : 4
      : moving
        ? fast
          ? 3
          : step > 0
            ? 1
            : 2
        : 0;
    if (npc && r === 0 && b.left > 2) idx = 4;

    const sit = npc
      ? busy && [0, 2].includes(b.index)
      : end && !moving && g.ending > 1.3;
    const pose = npc
      ? end && !moving
        ? 6
        : r === 0 && b.left > 1
          ? 5
          : angry && r !== 4 && b.mode !== "fly"
            ? 6
            : busy
              ? [2, -1, 3, 4, 7][b.index]
              : -1
      : sit
        ? 0
        : p.grin > 0.36 && !moving
          ? 1
          : -1;
    const [x, y, w, h] = pose >= 0 ? poses[pose] : frames[idx],
      height = npc ? 142 : 133,
      width = (height * w) / h;
    c.save();
    c.translate(a.x, a.y);
    c.fillStyle = "#321c1680";
    c.beginPath();
    c.ellipse(0, 0, npc ? 48 : 32, 6, 0, 0, 7);
    c.fill();
    c.translate(0, -bounce - jump - (sit ? 13 : 0));
    c.scale(sit ? -1 : a.face, 1);
    if (moving && fast) {
      c.strokeStyle = paper;
      c.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(-44, -54 - i * 11);
        c.lineTo(-76 - step * 11 + i * 6, -54 - i * 11);
        c.stroke();
      }
    }
    if (angry) c.rotate(0.13 * sin(t * 24));
    if (npc && b.mode === "fly") c.rotate(b.left * 9);
    if (!npc && p.grin > 0) c.rotate(0.23 * sin(p.grin * 6));
    if (npc && busy && b.index === 2) c.rotate(0.045 * sin(t * 13));
    const squash =
      (moving ? 0.045 * step : 0.015 * sin(t * 4)) +
      (angry ? 0.084 * sin(t * 17) : 0);
    c.scale(
      1 - squash + (npc && r === 0 ? 0.14 * sin(t * 27) : 0),
      (1 + squash) * (sit ? 0.83 : 1),
    );
    c.drawImage(
      pose >= 0 ? images.poses : images.actors,
      x * 2.2175,
      y * 2.2175,
      w * 2.2175,
      h * 2.2175,
      -width / 2,
      -height,
      width,
      height,
    );
    if (pose < 0 && !moving && !angry && t % 3.8 < 0.12) {
      c.fillStyle = "#a56338";
      c.fillRect(npc ? 13 : 8, npc ? -119 : -110, 10, 3);
    }
    if (npc && busy && b.index === 1) {
      const drink = false;
      c.translate(38, -70 + (drink ? sin(t * 4) * 18 : sin(t * 6) * 4));
      if (drink) piece(c, 227, 144, 17, 26, -9, -18);
      else {
        box(c, -9, -12, 23, 23, paper, 5, 2);
        label(c, "≈", 3, -23, 19, paper);
      }
    }
    if (npc && end) icon(c, 7, 37, -39, 65);
    if (!npc && p.grin > 0) {
      c.save();
      c.scale(a.face, 1);
      label(c, "Хи-хи!", 0, -146, 17, gold, "center", 4);
      c.restore();
    }
    c.restore();
    if (a.y !== top && a.y !== bottom) continue;
    if (npc) {
      const mark =
        b.mode === "chase"
          ? "!!!"
          : b.mode === "locked"
            ? "ТУК! " + Math.ceil(b.left)
            : b.mode === "wc"
              ? q.done.has(1)
                ? "Где рулон?!"
                : "Уф…"
              : r >= 0
                ? [
                    "Буль-буль!",
                    "?!",
                    "БАХ!",
                    "Пульт?!",
                    "ПР-Р-Р!",
                    "Кто завёл?!",
                    "ФУ!",
                    "Это я?!",
                  ][r]
                : b.mode === "rush"
                  ? "!"
                  : b.sight > 0
                    ? "?"
                    : "";
      if (mark || (busy && b.left < 4)) {
        const s = mark || "→ " + route[(b.index + 1) % 5][0],
          w = s.length * 10 + (mark ? 26 : 60),
          xx = Math.min(1195 - w / 2, Math.max(w / 2, a.x)),
          yy = a.y - 163 - jump * 0.55;
        box(c, xx - w / 2, yy - 17, w, 34, mark ? gold : paper, 16);
        label(c, s, xx + (mark ? 0 : 15), yy, 17);
        if (!mark) {
          const [sx, sy, sw, sh] = [
            [904, 390, 40, 44],
            [254, 114, 65, 41],
            [224, 141, 21, 30],
            [697, 158, 78, 63],
            [10, 407, 83, 75],
          ][b.index];
          piece(c, sx, sy, sw, sh, xx - w / 2 + 9, yy - 12, 26, 24);
        }
      }
      if (b.sight > 0) {
        box(c, b.x - 39, b.y - 143, 78, 10, paper);
        box(c, b.x - 39, b.y - 143, 78 * b.sight, 10, "#ed4b32", 5, 0);
      }
      if (r === 6)
        for (let i = 0; i < 20; i++) {
          const f = (t * 2 + i * 0.17) % 1;
          box(
            c,
            b.x + Math.sin(i * 17) * f * 94,
            b.y - 90 * 4 * f * (1 - f),
            9,
            12,
            i % 2 ? "#ff509a" : "#a2ed36",
            5,
            1,
          );
        }
    }
  }
  if (["wc", "locked"].includes(b.mode)) {
    piece(
      c,
      944,
      32,
      71,
      209,
      944 + sin(t * 32) * (b.mode === "locked" ? 5 : 0),
      32,
    );
    if (b.mode === "locked") {
      icon(c, 1, 977, 226, 46);
      lines(c, 982, 150);
    }
  } else if ([p, b].some((a) => a.y === top && Math.abs(a.x - 1018) < 56)) {
    box(c, 948, 43, 61, 195, "#392218", 1);
    piece(c, 948, 42, 62, 195, 948, 43, 17, 195);
  }
}
