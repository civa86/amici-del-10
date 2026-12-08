<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from '@/stores/main'
import { useSoundsStore } from '@/stores/sounds'
import StartScreen from '@/components/StartScreen.vue'
import GameHeader from '@/components/GameHeader.vue'
import GameScreen from '@/components/GameScreen.vue'
import GameOverScreen from '@/components/GameOverScreen.vue'
import NumberButton from '@/components/NumberButton.vue'
import WinPopup from '@/components/WinPopup.vue'
import VolumeIcon from '@/components/Icons/VolumeIcon.vue'
import RestartIcon from '@/components/Icons/RestartIcon.vue'
import FlagIcon from '@/components/Icons/FlagIcon.vue'

const store = useStore()
const sounds = useSoundsStore()

const localeName = computed(
  () => new Intl.DisplayNames([store.locale], { type: 'language' }).of(store.locale) ?? store.locale
)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-10 flex h-[calc(3.5rem+env(safe-area-inset-top))] items-center bg-ocean px-4 pt-[env(safe-area-inset-top)]"
  >
    <div class="mx-auto flex w-full max-w-126 items-center">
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
    </div>
  </header>
  <div class="app flex flex-col h-full place-items-center px-4 pt-[calc(3.5rem+env(safe-area-inset-top))] pb-16">
    <main
      class="relative grow flex w-full max-w-126 flex-col gap-4 rounded-device bg-white shadow-device select-none p-4"
    >
      <div class="screen flex flex-1 flex-col gap-5">
        <!-- GAME HEADER -->
        <GameHeader
          v-if="store.isPlaying"
          :is-playing="store.isPlaying"
          :correct="store.correctAnswer"
          :wrong="store.wrongAnswer"
          :levelInfo="store.currentLevel"
          :scores="store.scores"
        />
        <!-- GAME SCREEN -->
        <StartScreen v-if="store.isStart" @set-level="store.startGame" />
        <GameScreen
          v-if="store.isPlaying"
          :correct="store.correctAnswer"
          :wrong="store.wrongAnswer"
          :color-code="store.colorCode"
          :time-limit="store.currentLevel.timeLimit"
          :timer-key="store.timerKey"
          :timer-running="store.timerRunning"
          v-model="store.currentValue"
        />
        <GameOverScreen
          v-if="store.isGameOver"
          :scores="store.scores"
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
            :key="`num-button-${i}`"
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
  <footer class="absolute inset-x-0 bottom-6 px-4 text-white text-xs font-normal">
    <div class="mx-auto flex w-full max-w-126 items-center justify-between">
      <button
        type="button"
        class="block overflow-hidden rounded-[3px] shadow-sm ring-1 ring-white/40"
        :aria-label="localeName"
        :title="localeName"
        @click="store.nextLocale()"
      >
        <FlagIcon class="block h-4 w-6" :locale="store.locale" />
      </button>
      <span>{{ store.appVersion }}</span>
    </div>
  </footer>
  <WinPopup
    v-if="store.isPaused"
    :scores="store.scores"
    :current-level="store.currentLevel"
    :next-level="store.nextLevel"
    @next-level="store.goToNextLevel()"
    @continue="store.continueGame()"
  />
</template>
