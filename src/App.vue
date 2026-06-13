<script setup lang="ts">
import { ref } from 'vue';
import TitleScreen from './components/TitleScreen.vue';
import GameView from './components/GameView.vue';
import GameOver from './components/GameOver.vue';

// 画面の状態を管理する変数 ('title' | 'playing' | 'gameover')
const currentScreen = ref('title');
</script>

<template>
  <TitleScreen v-if="currentScreen === 'title'" @start="currentScreen = 'playing'" />
  
  <GameView v-else-if="currentScreen === 'playing'" @gameover="currentScreen = 'gameover'" />
  
  <GameOver 
    v-else-if="currentScreen === 'gameover'" 
    @retry="currentScreen = 'playing'" 
    @to-title="currentScreen = 'title'" 
  />
</template>