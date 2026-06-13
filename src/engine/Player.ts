// src/engine/Player.ts
export class Player {
  public x: number;
  public y: number;
  public width: number;
  public height: number;
  public normalSpeed: number = 5; // 通常時の速度
  public slowSpeed: number = 2;   // 低速時の速度（Shift押下時）

  // 💡 【最重要】東方仕様：見た目(50x50)に対して、当たり判定の半径は「たったの3ピクセル」にします！
  public hitboxRadius: number = 3; 

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.width = 50;  
    this.height = 50; 
  }

  // 💡 自機の「中心座標」を計算する便利な機能
  public get centerX(): number { return this.x + this.width / 2; }
  public get centerY(): number { return this.y + this.height / 2; }

  public move(keys: { [key: string]: boolean }, canvasWidth: number, canvasHeight: number) {
    // Shiftキーが押されているかどうかで速度を切り替える
    const currentSpeed = keys['Shift'] ? this.slowSpeed : this.normalSpeed;

    if (keys['ArrowUp'] || keys['w'])    this.y -= currentSpeed;
    if (keys['ArrowDown'] || keys['s'])  this.y += currentSpeed;
    if (keys['ArrowLeft'] || keys['a'])  this.x -= currentSpeed;
    if (keys['ArrowRight'] || keys['d']) this.x += currentSpeed;

    if (this.x < 0) this.x = 0;
    if (this.x > canvasWidth - this.width) this.x = canvasWidth - this.width;
    if (this.y < 0) this.y = 0;
    if (this.y > canvasHeight - this.height) this.y = canvasHeight - this.height;
  }

  public draw(ctx: CanvasRenderingContext2D, img: HTMLImageElement, keys: { [key: string]: boolean }) {
    // 1. 霊夢の画像を描画
    if (img.complete && img.width > 0) {
      ctx.drawImage(img, this.x, this.y, this.width, this.height);
    } else {
      ctx.fillStyle = 'white';
      ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    // 2. 💡 東方仕様：Shiftキー（低速移動）が押されている間だけ、中心に赤い「判定点」を表示
    if (keys['Shift']) {
      ctx.fillStyle = 'red';
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(this.centerX, this.centerY, this.hitboxRadius + 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke(); // 白い枠線を引いて見やすくする
    }
  }
}