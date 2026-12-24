import { Combos } from "./combos";
import { complex, tasks } from "./data/pranks";
export class Pranks {
  armed = new Set<number>();
  done = new Set<number>();
  combo = new Combos();
  score = 0;
  rage = 0;
  alarm = Infinity;
  trigger(i: number, time: number) {
    this.armed.delete(i);
    this.done.add(i);
    const title = this.combo.add(time, this.done),
      m = this.combo.mult;
    const pts = (complex.includes(i) ? 200 : 100) * m;
    this.score += pts;
    this.rage = Math.min(
      100,
      this.rage + (complex.includes(i) ? 15 : 10) + Math.min(20, (m - 1) * 10),
    );
    return (title || tasks[i][0]) + "  +" + pts;
  }
}
