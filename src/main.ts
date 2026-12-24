import Phaser from "phaser";
import { images } from "./art";
import { World } from "./state";
import { draw } from "./ui";
import { hit } from "./objects";
import { room } from "./data/rooms";
const cover = document.querySelector("#cover") as HTMLElement;
const start = document.querySelector("button")!;
class House extends Phaser.Scene {
  surface!: Phaser.Textures.CanvasTexture;
  g?: World;
  last = -500;
  downX = 0;
  downY = 0;
  px = -10;
  py = -10;
  lastStep = 0;
  preload() {
    for (const key of ["actors", "house", "items", "poses"])
      this.load.image(key, "./" + key + ".png");
    this.load.audio("fx", "./fx.wav");
    ["alarm", "door", "grunt", "giggle", "boing"].forEach((key, i) =>
      this.load.audio(key, "./" + i + ".wav"),
    );
  }
  fx = (key: string) => {
    if (this.sound.mute) return;
    const sprite: Record<string, number[]> = {
      step: [0, 0.68],
      grab: [0, 0.25],
      tv: [2, 0.7],
      laugh: [13.95, 2],
    };
    if (sprite[key]) {
      const [start, duration] = sprite[key];
      const sound = this.sound.add("fx");
      sound.addMarker({ name: key, start, duration });
      sound.once("complete", () => sound.destroy());
      sound.play(key, { volume: key === "step" ? 0.11 : 0.32 });
    } else this.sound.play(key, { volume: 0.55 });
  };
  restart() {
    this.g = new World(this.fx);
    this.lastStep = 0;
    this.fx("tv");
  }
  create() {
    for (const key of ["actors", "house", "items", "poses"])
      images[key] = this.textures.get(key).getSourceImage() as HTMLImageElement;
    this.surface = this.textures.createCanvas("stage", 1200, 675)!;
    this.add.image(0, 0, "stage").setOrigin(0);
    start.disabled = false;
    start.onclick = () => {
      cover.hidden = true;
      this.sound.unlock();
      this.restart();
    };
    this.input.mouse?.disableContextMenu();
    this.input.on("pointermove", (a: Phaser.Input.Pointer) => {
      this.px = a.x;
      this.py = a.y;
    });
    this.input.on("pointerdown", (a: Phaser.Input.Pointer) => {
      const g = this.g;
      if (!g || g.mode === "ending") return;
      const { x, y } = a;
      if (a.rightButtonDown()) {
        g.p.cancel();
        return;
      }
      if (g.mode !== "play") {
        if (
          g.mode === "pause" &&
          Math.abs(y - 385) < 22 &&
          Math.abs(x - 600) < 120
        )
          this.restart();
        else if (
          Math.abs(x - 600) < 150 &&
          Math.abs(y - (g.mode === "book" ? 605 : 470)) < 34
        ) {
          if (g.mode === "pause" || g.mode === "book") g.mode = "play";
          else this.restart();
        }
        return;
      }
      if (y < 49) {
        if (x > 1134) g.mode = "pause";
        else if (x > 1075) this.sound.mute = !this.sound.mute;
        return;
      }
      if (y > 611) {
        if (x > 1000) g.mode = "book";
        else g.p.inv.select(Math.floor((x - 321) / 70));
        return;
      }
      const run =
        a.downTime - this.last < 335 &&
        Math.hypot(x - this.downX, y - this.downY) < 45;
      this.downX = x;
      this.downY = y;
      this.last = a.downTime;
      this.px = x;
      this.py = y;
      g.p.order(x, y - 46, run, hit(g, x, y - 46));
    });
    this.input.keyboard?.on("keydown-ESC", () => {
      if (this.g && ["pause", "book", "play"].includes(this.g.mode))
        this.g.mode = this.g.mode === "play" ? "pause" : "play";
    });
  }
  update(_: number, ms: number) {
    const g = this.g;
    if (!g) return;
    const before = room(g.p),
      other = room(g.b);
    g.tick(Math.min(ms / 1000, 0.065));
    if (before !== room(g.p) || other !== room(g.b)) this.fx("door");
    if (g.p.path.length && g.time > this.lastStep) {
      this.fx("step");
      this.lastStep = g.time + (g.p.run ? 0.44 : 0.68);
    }
    draw(this.surface.context, g, this.px, this.py, this.sound.mute);
    this.surface.refresh();
  }
}
new Phaser.Game({
  type: Phaser.CANVAS,
  width: 1200,
  height: 675,
  scene: House,
  banner: false,
  scale: {
    parent: document.querySelector("main")!,
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
});
