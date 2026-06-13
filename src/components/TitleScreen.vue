<template>
  <div class="screen">
    <h1>東方風弾幕STG</h1>
    <button @click="$emit('start')">ゲームスタート</button>
  </div>
</template>

<style scoped>
.screen { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; }
button { padding: 20px 40px; font-size: 24px; cursor: pointer; }
</style>