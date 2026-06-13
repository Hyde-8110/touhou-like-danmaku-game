// src/engine/Enemy.ts
import { EnemyBullet } from './EnemyBullet';

export class Enemy {
  public x: number;
  public y: number;
  public radius: number = 20;
  public speed: number = 1.5;
  public hp: number = 3;
  private shotTimer: number = 0;

  public isShooter: boolean;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;

    this.isShooter = Math.random() < 0.3; 

    // 弾を撃たない敵は、ちょっと体力を低く（1発で倒せるように）しておきます
    if (!this.isShooter) {
      this.hp = 1;
    }

  }

  // 💡 変更：引数に playerX, playerY を追加
  public update(playerX: number, playerY: number): EnemyBullet[] {
    this.y += this.speed;
    this.shotTimer++;

    const newBullets: EnemyBullet[] = [];

    if (this.isShooter) {
      this.shotTimer++;

      // 約1.5秒（90フレーム）ごとに発射
      if (this.shotTimer >= 90) {
        const angleToPlayer = Math.atan2(playerY - this.y, playerX - this.x);
        const bulletSpeed = 2.5; // 弾の速度も少しだけ優しくしました
        const spread = 0.3;

        // 3方向（扇状）に弾を出す
        for (let i = -1; i <= 1; i++) {
          const angle = angleToPlayer + (i * spread);
          newBullets.push(new EnemyBullet(this.x, this.y, angle, bulletSpeed));
        }
        
        this.shotTimer = 0;
      }
    }

    return newBullets;
  }

  public draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = 'red';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}