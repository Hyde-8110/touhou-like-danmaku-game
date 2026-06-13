<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { Player } from '../engine/Player';
import { Bullet } from '../engine/Bullet';
import { Enemy } from '../engine/Enemy';
import { EnemyBullet } from '../engine/EnemyBullet';
import reimuImgUrl from '../assets/reimumin.png';

const emit = defineEmits(['gameover']);

const canvasRef = ref<HTMLCanvasElement | null>(null);

const playerImage = new Image();
playerImage.src = reimuImgUrl;

const player = new Player(220, 500);
let bullets: Bullet[] = [];
let enemies: Enemy[] = [];
let enemyBullets: EnemyBullet[] = [];
const keys: { [key: string]: boolean } = {};
let animationFrameId: number;
let spawnTimer = 0;

window.addEventListener('keydown', (e) => {
  keys[e.key] = true;
  if (e.key === 'z' || e.key === 'Z') {
    bullets.push(new Bullet(player.centerX, player.centerY));
  }
});

const gameLoop = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
  // 1. ロジック更新
  player.move(keys, canvas.width, canvas.height);
  
  // 自機の弾更新（安全なフィルター方式に変更）
  bullets.forEach(b => b.update());
  bullets = bullets.filter(b => b.y >= 0);

  spawnTimer++;
  if (spawnTimer >= 150) {
    const randomX = Math.random() * (canvas.width - 40) + 20;
    enemies.push(new Enemy(randomX, -20));
    spawnTimer = 0;
  }

  // 敵の更新 ＆ 敵の弾の回収
  enemies.forEach((e) => {
    const newBullets = e.update(player.centerX, player.centerY);
    if (newBullets.length > 0) {
      enemyBullets.push(...newBullets);
    }
  });
  enemies.forEach(e => e.update(player.centerX, player.centerY));
  enemies = enemies.filter(e => e.y <= canvas.height);

  // 敵の弾の更新
  enemyBullets.forEach(eb => eb.update());
  enemyBullets = enemyBullets.filter(eb => 
    eb.x >= 0 && eb.x <= canvas.width && eb.y >= 0 && eb.y <= canvas.height
  );

  // 当たり判定（自機弾 ✕ 敵）
  bullets.forEach((b, bIndex) => {
    enemies.forEach((e, eIndex) => {
      const dx = b.x - e.x;
      const dy = b.y - e.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < b.radius + e.radius) {
        e.hp--;
        bullets.splice(bIndex, 1);
        if (e.hp <= 0) {
          enemies.splice(eIndex, 1);
        }
      }
    });
  });

  // ==================================================
  // 💡 安全対策：被弾判定（敵の弾 ✕ 霊夢の赤い点）
  // ==================================================
  for (const eb of enemyBullets) {
    const dx = eb.x - player.centerX;
    const dy = eb.y - player.centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < eb.radius + player.hitboxRadius) {
      // 念のためコンソールにも出力
      console.log("被弾しました！ゲームオーバーを送信します。");
      emit('gameover');
      return; // ループを抜けてゲームを停止させる
    }
  }

  // 敵本体との衝突判定（体当たり）
  for (const e of enemies) {
    const dx = e.x - player.centerX;
    const dy = e.y - player.centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < e.radius + player.hitboxRadius) {
      console.log("敵に体当たりされました！");
      emit('gameover');
      return;
    }
  }

  // 2. 描画
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  player.draw(ctx, playerImage, keys);
  bullets.forEach(b => b.draw(ctx));
  enemies.forEach(e => e.draw(ctx));
  enemyBullets.forEach(eb => eb.draw(ctx));

  animationFrameId = requestAnimationFrame(() => gameLoop(ctx, canvas));
};

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  window.addEventListener('keyup', (e) => { keys[e.key] = false; });
  gameLoop(ctx, canvas);
});

onUnmounted(() => { cancelAnimationFrame(animationFrameId); });
</script>

<template>
  <div class="game-container">
    <h1>東方風 弾幕STG</h1>
    <p>【Z】キーでショット / 【Shift】で低速移動</p>
    <p>使用した生成AI...Gemini</p>
    <canvas ref="canvasRef" width="480" height="640"></canvas>
  </div>
</template>

<style scoped>
.game-container { text-align: center; }
canvas { border: 4px solid #555; box-shadow: 0 0 20px rgba(0,0,0,0.8); }
</style>