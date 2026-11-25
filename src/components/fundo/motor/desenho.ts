export type Ctx = CanvasRenderingContext2D;

export function segmento(c: Ctx, x1: number, y1: number, x2: number, y2: number) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function ponto(c: Ctx, x: number, y: number, r: number) {
  c.beginPath();
  c.arc(x, y, r, 0, 6.2832);
  c.fill();
}
