<template>
  <div class="screen">
    <h1 class="gameover-title">GAME OVER</h1>
    <p>レイムミンがピチューンしました…</p>
    <button @click="$emit('retry')">リトライ</button>
    <button class="btn-secondary" @click="$emit('to-title')">タイトルに戻る</button>
  </div>
</template>

<style scoped>
.screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #111;
  color: #ff4444;
  font-family: sans-serif;
}
.gameover-title {
  font-size: 48px;
  margin-bottom: 20px;
  text-shadow: 0 0 10px rgba(255, 0, 0, 0.5);
}
button {
  padding: 15px 30px;
  font-size: 20px;
  background-color: #333;
  color: white;
  border: 2px solid #ff4444;
  cursor: pointer;
  transition: 0.2s;
}
button:hover {
  background-color: #ff4444;
  color: black;
}
.btn-secondary {
  border-color: #888;
  color: #ccc;
}
.btn-secondary:hover {
  background-color: #ccc;
  color: black;
  border-color: #ccc;
}
</style>