import { Actor } from "./navigation";
import { bottom, top } from "./data/rooms";
import { Spot } from "./data/items";
import { Inventory } from "./inventory";
export class Player extends Actor {
  inv = new Inventory();
  hidden = false;
  run = false;
  pending?: Spot;
  lives = 3;
  grace = 0;
  grin = 0;
  constructor() {
    super(798, bottom);
    this.face = 1;
  }
  cancel() {
    this.pending = undefined;
    this.inv.selected = -1;
    this.path = [];
    if (this.y !== top && this.y !== bottom)
      this.go(this.y < 410 ? 504 : 728, this.y < 410 ? top : bottom);
  }
  order(x: number, y: number, run: boolean, s?: Spot) {
    this.hidden = false;
    this.run = run;
    this.pending = s;
    let floor = y < 281 ? top : bottom;
    if (s) {
      x = s.x;
      floor = s.y < 281 ? top : bottom;
      if (s.door && !(s.task === 2 && this.inv.selected === 1)) {
        this.pending = undefined;
        if (s.x === 624) {
          floor = this.y < 410 ? bottom : top;
          x = floor === top ? 510 : 730;
        } else {
          const wall = s.task === 2 ? 1020 : s.x === 759 ? 759 : 470;
          x = wall + (this.x < wall ? 65 : -65);
        }
      }
    }
    this.go(Math.max(42, Math.min(x, 1158)), floor);
  }
}
