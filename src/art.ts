export type C = CanvasRenderingContext2D;
export const ink = "#341b16",
  paper = "#fff1bf",
  gold = "#ffd651";
export const images: Record<string, HTMLImageElement> = {};
export function box(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  color = paper,
  r = 10,
  line = 3,
) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = color;
  c.fill();
  c.strokeStyle = ink;
  c.lineWidth = line;
  if (line) c.stroke();
}
export function label(
  c: C,
  s: string,
  x: number,
  y: number,
  size = 18,
  color = ink,
  align: CanvasTextAlign = "center",
  outline = 0,
) {
  c.font = "900 " + size + 'px "Trebuchet MS",Arial,sans-serif';
  c.textAlign = align;
  c.textBaseline = "middle";
  c.lineJoin = "round";
  c.lineWidth = outline;
  c.strokeStyle = ink;
  if (outline) c.strokeText(s, x, y);
  c.fillStyle = color;
  c.fillText(s, x, y);
}
export function icon(c: C, i: number, x: number, y: number, r = 40) {
  c.drawImage(
    images.items,
    (i % 4) * 443,
    Math.floor(i / 4) * 444,
    443,
    443,
    x - r / 2,
    y - r / 2,
    r,
    r,
  );
}
export function piece(
  c: C,
  x: number,
  y: number,
  w: number,
  h: number,
  dx: number,
  dy: number,
  dw = w,
  dh = h,
) {
  c.drawImage(
    images.house,
    x * 1.4783,
    y * 1.4783,
    w * 1.4783,
    h * 1.4783,
    dx,
    dy,
    dw,
    dh,
  );
}
export function face(
  c: C,
  b: boolean,
  x: number,
  y: number,
  size: number,
  rage = 0,
  t = 0,
) {
  c.save();
  c.translate(x, y);
  c.beginPath();
  c.arc(0, 0, size / 2, 0, 7);
  c.clip();
  c.fillStyle = b ? "#f7ac53" : "#8cbe83";
  c.fillRect(-size, -size, size * 2, size * 2);
  if (b) c.scale(-1, 1);
  c.drawImage(
    images.actors,
    ...((b ? [105, 447, 225, 172] : [134, 0, 167, 151]) as [
      number,
      number,
      number,
      number,
    ]),
    -size * 0.6,
    -size * 0.44,
    size * 1.24,
    size,
  );
  if (b) {
    c.fillStyle = "rgba(255,32,0," + rage / 210 + ")";
    c.fillRect(-size, -size, size * 2, size * 2);
    if (rage > 30) {
      c.translate(size * 0.17, size * 0.22);
      c.rotate(Math.sin(26 * t) * rage * 0.002);
      c.drawImage(
        images.actors,
        204,
        519,
        120,
        59,
        -size * 0.25,
        -size * 0.18,
        size * 0.65,
        size * 0.32,
      );
    }
  }
  c.restore();
}
