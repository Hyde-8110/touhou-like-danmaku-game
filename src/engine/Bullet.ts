// src/engine/Bullet.ts
export class Bullet {
  public x: number;
  public y: number;
  public speed: number = 10; // 弾の速度
  public radius: number = 4; // 弾の大きさ

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  // 弾を上に動かす
  public update() {
    this.y -= this.speed;
  }

  // 弾を描画する
  public draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = 'yellow';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}