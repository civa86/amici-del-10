<script setup lang="ts">
import { useStore } from '@/stores/main'
import StartScreen from '@/components/StartScreen.vue'
import GameScreen from '@/components/GameScreen.vue'
import GameOverScreen from '@/components/GameOverScreen.vue'
import NumberButton from '@/components/NumberButton.vue'
import TitleBadge from '@/components/TitleBadge.vue'

const store = useStore()
</script>

<template>
  <div class="app flex flex-col min-h-dvh place-items-center px-4 py-12">
    <main
      class="relative grow flex w-full max-w-104 flex-col gap-4 rounded-device bg-white shadow-device select-none p-4"
    >
      <div class="screen flex flex-1 flex-col gap-5">
        <header
          v-if="store.isPlaying"
          class="flex items-center justify-between gap-3 opacity-0 animate-in [animation-delay:calc(100ms)]"
        >
          <h1 class="title">Gli amici del <TitleBadge /></h1>
          <div class="score">
            <span class="score-star" :class="{ 'is-celebrating': store.correctAnswer, 'is-failing': store.wrongAnswer }"
              >★</span
            ><span id="score">{{ store.scores }}</span>
          </div>
        </header>

        <!-- GAME SCREEN -->
        <StartScreen v-if="store.isStart" @click="store.startGame()" />
        <GameScreen
          v-if="store.isPlaying"
          :correct="store.correctAnswer"
          :wrong="store.wrongAnswer"
          v-model="store.currentValue"
        />
        <GameOverScreen v-if="store.isGameOver" :points="store.scores" @click="store.restartGame()" />

        <!-- NUMPAD -->
        <section
          v-if="store.isPlaying"
          class="opacity-0 animate-in [animation-delay:calc(200ms)] min-w-0 grid grid-cols-3 content-start gap-2.5"
        >
          <NumberButton
            v-for="i in 9"
            :wrong="store.wrongAnswer"
            :wait="store.isAnswering"
            :answer="store.answer"
            :num="i"
            @click="store.submitReponse(i)"
          />
          <NumberButton
            class="col-start-2"
            :wrong="store.wrongAnswer"
            :wait="store.isAnswering"
            :answer="store.answer"
            :num="0"
            @click="store.submitReponse(0)"
          />
        </section>
      </div>
    </main>
  </div>
  <footer class="absolute right-2 bottom-2 text-white text-xs font-normal">
    {{ store.appVersion }}
  </footer>
</template>
