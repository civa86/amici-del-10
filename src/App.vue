<script setup lang="ts">
import { useStore } from '@/stores/main'
import StartScreen from '@/components/StartScreen.vue'
import GameScreen from '@/components/GameScreen.vue'
import GameOverScreen from '@/components/GameOverScreen.vue'

const store = useStore()
</script>

<template>
  <section class="twr-10 relative block w-full h-full box-border text-ink font-mono select-none">
    <div class="grid grid-cols-[minmax(0,1fr)] gap-4 max-w-152 mx-auto px-4 py-12 h-full">
      <div
        class="min-w-0 flex flex-col rounded-[34px] bg-[#23282b] p-[clamp(0.7rem,0.5rem+1.2vw,1.3rem)] [box-shadow:inset_0_2px_0_rgba(255,255,255,0.18),inset_0_-3px_0_rgba(0,0,0,0.55),0_20px_44px_-22px_rgba(0,0,0,0.8)]"
      >
        <div
          class="grow relative isolate overflow-hidden rounded-(--twr-10-curve) p-[clamp(0.9rem,0.6rem+1.6vw,1.8rem)] [background:radial-gradient(120%_100%_at_50%_42%,#082018_0%,var(--color-tube)_76%)] [box-shadow:inset_0_0_0_2px_#04100b,inset_0_0_32px_8px_rgba(0,0,0,0.8)]"
        >
          <div class="h-full flex flex-col gap-5">
            <div class="min-w-0 grid content-start gap-3.5">
              <h3
                class="m-0 min-w-0 font-bold tracking-[0.16em] text-fg text-[clamp(0.95rem,0.75rem+1.2vw,1.35rem)] [text-shadow:0_0_6px_rgba(125,250,176,0.55)]"
              >
                GLI AMICI DEL 10
              </h3>
            </div>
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
              class="opacity-0 animate-in [animation-delay:calc(200ms)] min-w-0 grid grid-cols-3 content-start gap-2.5"
              :class="{ 'text-error': store.wrongAnswer }"
              v-if="store.isPlaying"
            >
              <div
                v-for="i in 9"
                class="rounded border border-[rgba(125,250,176,0.28)] bg-[rgba(125,250,176,0.04)] text-2xl text-center"
                :class="{
                  'opacity-40': !store.wrongAnswer && i !== store.answer && store.isAnswering,
                  'border-[rgba(125,250,176,0.28)] bg-[rgba(125,250,176,0.04)]': !store.wrongAnswer,
                  'border-[rgba(232,35,35,0.68)]': store.wrongAnswer
                }"
                @click="store.submitReponse(i)"
              >
                <div class="p-4" :key="`numpad-${i}`">{{ i }}</div>
              </div>
              <div
                class="col-start-2 rounded border text-2xl text-center bg-[rgba(125,250,176,0.04)]"
                :class="{
                  'opacity-40': !store.wrongAnswer && 0 !== store.answer && store.isAnswering,
                  'border-[rgba(125,250,176,0.28)] bg-[rgba(125,250,176,0.04)]': !store.wrongAnswer,
                  'border-[rgba(232,35,35,0.68)]': store.wrongAnswer
                }"
                @click="store.submitReponse(0)"
              >
                <div class="p-4">0</div>
              </div>
            </section>
          </div>

          <div
            class="twr-10__scan absolute inset-0 z-4 pointer-events-none opacity-50 [background:repeating-linear-gradient(to_bottom,rgba(0,0,0,0)_0,rgba(0,0,0,0)_calc(var(--twr-10-scan)-1px),rgba(0,0,0,0.7)_calc(var(--twr-10-scan)-1px),rgba(0,0,0,0.7)_var(--twr-10-scan))]"
            aria-hidden="true"
          ></div>
          <div
            class="absolute -inset-px z-5 pointer-events-none [background:radial-gradient(118%_106%_at_50%_50%,rgba(0,0,0,0)_54%,rgba(0,0,0,0.5)_86%,rgba(0,0,0,0.88)_100%)]"
            aria-hidden="true"
          ></div>
        </div>

        <div
          class="flex items-center justify-between gap-3 min-w-0 pt-2.5 px-1.5 pb-0.5 text-[0.62rem] tracking-[0.2em] text-[#8d9498]"
        >
          <span>vers. {{ store.appVersion }}</span>
          <span
            class="flex-none size-2.25 rounded-full"
            :class="{
              'bg-[#f06363] [box-shadow:0_0_8px_2px_rgba(232,35,35,0.85)]': store.isGameOver,
              'bg-[#63f0a0] [box-shadow:0_0_8px_2px_rgba(99,240,160,0.65)]': !store.isGameOver
            }"
            aria-hidden="true"
          ></span>
        </div>
      </div>
    </div>
  </section>
</template>
