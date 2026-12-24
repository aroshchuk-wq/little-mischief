import { top, bottom, stairs, Point } from "./data/rooms";
export class Actor {
  path: Point[] = [];
  face = 1;
  constructor(
    public x: number,
    public y: number,
  ) {}
  go(x: number, y: number) {
    this.path = [];
    if (y !== this.y) {
      const i = y === top ? 0 : 1;
      if (this.y === top || this.y === bottom) this.path.push(stairs[1 - i]);
      this.path.push(stairs[i]);
    }
    this.path.push({ x, y });
  }
  step(speed: number, dt: number) {
    const to = this.path[0];
    if (!to) return true;
    const dx = to.x - this.x,
      dy = to.y - this.y,
      d = Math.hypot(dx, dy);
    if (dx) this.face = Math.sign(dx);
    if (d <= speed * dt) {
      this.x = to.x;
      this.y = to.y;
      this.path.shift();
    } else {
      this.x += (speed * dt * dx) / d;
      this.y += (speed * dt * dy) / d;
    }
    return !this.path.length;
  }
}
