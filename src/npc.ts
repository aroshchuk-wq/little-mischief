import { Actor } from "./navigation";
import { route } from "./data/route";
import { top, bottom, room } from "./data/rooms";
import type { World } from "./state";
type Mode =
  | "walk"
  | "idle"
  | "react"
  | "rush"
  | "wc"
  | "locked"
  | "fly"
  | "alarm"
  | "chase";
export class Boris extends Actor {
  mode: Mode = "idle";
  index = 0;
  left = 12;
  reaction = -1;
  sight = 0;
  ringing = false;
  constructor() {
    super(247, bottom);
    this.face = -1;
  }
  travel(i: number) {
    this.index = i % route.length;
    const [, x, y] = route[this.index];
    this.go(x, y);
    this.mode = "walk";
  }
  react(g: World, id: number) {
    this.reaction = id;
    this.mode = "react";
    this.left = id === 0 ? 2.8 : 2.2;
    g.reward(id);
  }
  arrive(g: World) {
    const [, , , duration, face] = route[this.index];
    this.face = face;
    const task = [[3], [], [4, 7], [], [6]][this.index].find((i) =>
      g.q.armed.has(i),
    );
    if (task !== undefined) this.react(g, task);
    else {
      this.mode = "idle";
      this.left = duration;
      if (this.index === 0) g.fx("tv");
    }
  }
  lock(g: World) {
    this.mode = "locked";
    this.left = 10;
    g.fx("door");
  }
  update(g: World, d: number) {
    const p = g.p,
      q = g.q;
    this.left -= d;
    if (g.time >= q.alarm) {
      q.alarm = Infinity;
      this.ringing = true;
      g.fx("alarm");
    }
    if (this.ringing && ["idle", "walk"].includes(this.mode)) {
      this.mode = "alarm";
      this.go(867, top);
    }
    switch (this.mode) {
      case "walk":
        if (this.step(133, d)) this.arrive(g);
        break;
      case "idle":
        if (this.left <= 0) {
          if (this.index === 3 && q.armed.has(0)) this.react(g, 0);
          else if (
            this.index === 3 &&
            q.done.has(0) &&
            (!q.done.has(1) || !q.done.has(2))
          ) {
            this.mode = "rush";
            this.go(1110, top);
          } else this.travel(this.index + 1);
        }
        break;
      case "alarm":
        if (this.step(235, d)) {
          this.ringing = false;
          this.react(g, 5);
        }
        break;
      case "react":
        if (this.left <= 0) {
          if (this.reaction === 0) {
            this.go(1110, top);
            this.mode = "rush";
          } else if (this.reaction === 5) this.travel(4);
          else this.arrive(g);
        }
        break;
      case "rush":
        if (this.step(385, d)) {
          this.mode = "wc";
          this.left = 12;
          this.face = -1;
          if (q.armed.has(1)) g.reward(1);
        }
        break;
      case "wc":
        if (this.left <= 0) this.travel(4);
        break;
      case "locked":
        if (this.left <= 0) {
          g.reward(2);
          this.mode = "fly";
          this.go(851, top);
          this.left = 0.72;
        }
        break;
      case "fly":
        if (this.step(365, d)) this.travel(4);
        break;
      case "chase": {
        if (p.hidden || this.left <= 0) {
          this.travel(this.index);
          p.grace = 2;
          break;
        }
        if (p.y === top || p.y === bottom) this.go(p.x, p.y);
        this.step(240, d);
        if (Math.hypot(this.x - p.x, this.y - p.y) < 42) {
          p.lives--;
          p.cancel();
          p.path = [];
          p.x = 798;
          p.y = bottom;
          p.grace = 4;
          g.notice("Попался! Минус жизнь");
          g.fx("grunt");
          g.shake = 0.35;
          if (!p.lives) g.finish(false);
          this.travel(this.index);
        }
        break;
      }
    }
    const sees =
      !p.hidden &&
      p.grace <= 0 &&
      room(p) === room(this) &&
      room(p) !== "Лестница" &&
      ((p.x - this.x) * this.face >= 0 || Math.abs(p.x - this.x) < 32);
    const distracted = this.mode === "idle" && [0, 2].includes(this.index);
    this.sight = Math.max(
      0,
      this.sight +
        d *
          (sees && ["idle", "walk"].includes(this.mode)
            ? (distracted ? 0.28 : 1) / 1.5
            : -2),
    );
    if (this.sight >= 1) {
      this.mode = "chase";
      this.left = 4;
      this.sight = 0;
      g.fx("grunt");
      g.notice("Беги в укрытие!");
    }
  }
}
