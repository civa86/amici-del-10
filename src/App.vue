<script setup lang="ts">
import { useStore } from '@/stores/main'
import { useSoundsStore } from '@/stores/sounds'
import StartScreen from '@/components/StartScreen.vue'
import GameScreen from '@/components/GameScreen.vue'
import GameOverScreen from '@/components/GameOverScreen.vue'
import NumberButton from '@/components/NumberButton.vue'
import TitleBadge from '@/components/TitleBadge.vue'
import VolumeIcon from '@/components/VolumeIcon.vue'
import RestartIcon from '@/components/RestartIcon.vue'

const store = useStore()
const sounds = useSoundsStore()
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-10 flex h-[calc(3.5rem+env(safe-area-inset-top))] items-center bg-ocean px-4 pt-[env(safe-area-inset-top)]"
  >
    <button
      v-if="!store.isStart"
      type="button"
      class="grid size-9 place-items-center rounded-full bg-ink/20 text-white"
      aria-label="Ricomincia"
      @click="store.restartApp()"
    >
      <RestartIcon class="size-5" />
    </button>
    <button
      type="button"
      class="ml-auto grid size-9 place-items-center rounded-full bg-ink/20 transition-opacity"
      :class="sounds.muted ? 'text-white/60' : 'text-white'"
      :aria-label="sounds.muted ? 'Attiva audio' : 'Disattiva audio'"
      :aria-pressed="sounds.muted"
      @click="sounds.toggleMute()"
    >
      <VolumeIcon class="size-6" :muted="sounds.muted" />
    </button>
  </header>
  <div class="app flex flex-col h-full place-items-center px-4 pt-[calc(3.5rem+env(safe-area-inset-top))] pb-16">
    <main
      class="relative grow flex w-full max-w-126 flex-col gap-4 rounded-device bg-white shadow-device select-none p-4"
    >
      <div class="screen flex flex-1 flex-col gap-5">
        <header
          v-if="store.isPlaying"
          class="flex items-center justify-between gap-3 opacity-0 animate-in [animation-delay:calc(100ms)]"
        >
          <div class="flex flex-col gap-1">
            <h1 class="title">Gli amici del <TitleBadge /></h1>
            <span class="text-xs font-medium uppercase text-(--pair)" :data-key="store.currentLevel.colorKey">
              {{ store.currentLevel.label }}
            </span>
          </div>
          <div class="score">
            <span class="score-star" :class="{ 'is-celebrating': store.correctAnswer, 'is-failing': store.wrongAnswer }"
              >★</span
            ><span id="score">{{ store.scores }}</span>
          </div>
        </header>

        <!-- GAME SCREEN -->
        <StartScreen v-if="store.isStart" @set-level="store.startGame" />
        <GameScreen
          v-if="store.isPlaying"
          :correct="store.correctAnswer"
          :wrong="store.wrongAnswer"
          v-model="store.currentValue"
        />
        <GameOverScreen
          v-if="store.isGameOver"
          :points="store.scores"
          :restart-delay="store.restartDelay"
          @click="store.restartGame()"
        />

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
  <footer class="absolute right-4 bottom-4 text-white text-xs font-normal">
    {{ store.appVersion }}
  </footer>
</template>
