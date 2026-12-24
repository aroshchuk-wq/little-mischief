import { Player } from "./player";
import { Boris } from "./npc";
import { Pranks } from "./pranks";
import { interact } from "./objects";
import { bottom } from "./data/rooms";
export class World {
  p = new Player();
  b = new Boris();
  q = new Pranks();
  time = 0;
  taken = new Set<number>();
  msg = "";
  until = 0;
  shake = 0;
  ending = 0;
  mode: "play" | "pause" | "book" | "win" | "lose" | "ending" = "play";
  record = 0;
  constructor(
    public fx: (s: string) => void,
    private save = true,
  ) {
    try {
      this.record = Number(localStorage.getItem("mischief") || 0);
    } catch {}
    this.notice("Доведи Бориса до 100% ярости! Подсказки в блокноте", 5);
  }
  notice(s: string, t = 2) {
    this.msg = s;
    this.until = this.time + t;
  }
  reward(id: number) {
    this.notice(this.q.trigger(id, this.time), 2.1);
    this.shake = 0.3;
    this.fx("boing");
    this.fx("laugh");
  }
  finish(win: boolean) {
    this.mode = win ? "win" : "lose";
    this.record = Math.max(this.record, this.q.score);
    if (this.save)
      try {
        localStorage.setItem("mischief", String(this.record));
      } catch {}
  }
  tick(d: number) {
    if (this.mode !== "play" && this.mode !== "ending") return;
    this.time += d;
    this.shake -= d;
    const { b, p } = this;
    if (this.mode === "ending") {
      this.ending += d;
      if (this.ending > 1.3) {
        b.step(440, d);
        p.step(335, d);
      }
      if (this.ending > 7) this.finish(true);
      return;
    }
    p.grace -= d;
    p.grin -= d;
    if (p.step(p.run ? 352 : 187, d)) interact(this);
    b.update(this, d);
    if (
      this.q.rage >= 100 &&
      !["react", "fly", "locked", "rush", "wc"].includes(b.mode)
    ) {
      this.mode = "ending";
      b.go(-100, bottom);
      p.hidden = false;
      p.go(260, bottom);
      p.run = true;
      this.notice("Всё! С меня хватит!", 2);
      this.fx("grunt");
    }
  }
}
