import { chains } from "./data/pranks";
export class Combos {
  awards: string[] = [];
  times: number[] = [];
  best = 1;
  mult = 1;
  add(now: number, done: Set<number>) {
    this.times = this.times.filter((t) => now - t <= 60);
    this.times.push(now);
    const earned = chains.filter(
      ([name, ids]) =>
        !this.awards.includes(name) &&
        (ids.length ? ids.every((id) => done.has(id)) : this.times.length >= 4),
    );
    this.awards.push(...earned.map((c) => c[0]));
    this.mult = Math.max(1, ...earned.map((c) => c[1].length || 4));
    this.best = Math.max(this.best, this.mult);
    return earned.map((c) => c[0]).join(" + ");
  }
}
