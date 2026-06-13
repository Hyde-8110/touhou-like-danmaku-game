// src/engine/EnemyBullet.ts
export class EnemyBullet {
  public x: number;
  public y: number;
  public vx: number; // 1フレームにX軸に進む量
  public vy: number; // 1フレームにY軸に進む量
  public radius: number = 5; // 敵の弾のサイズ

  constructor(x: number, y: number, angle: number, speed: number) {
    this.x = x;
    this.y = y;
    // 数学の「三角関数」を使って、角度から進む方向（速度）を計算します
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
  }

  public update() {
    this.x += this.vx;
    this.y += this.vy;
  }

  // 敵の弾を描画（東方っぽく怪しく光る青い弾）
  public draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#00ffff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // 内側を白くして、エネルギー弾っぽく見せる
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius - 2, 0, Math.PI * 2);
    ctx.fill();
  }
}