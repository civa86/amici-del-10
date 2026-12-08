<script setup lang="ts">
import MedalIcon from '@/components/Icons/MedalIcon.vue'
import type { GameLevelInfo } from '@/stores/main'

defineProps<{
  scores: number
  currentLevel: GameLevelInfo
  nextLevel?: GameLevelInfo
}>()

const emit = defineEmits<{
  (e: 'nextLevel'): void
  (e: 'continue'): void
}>()
</script>

<template>
  <div class="fixed inset-0 z-20 grid place-items-center bg-ink/40 p-6 select-none" role="dialog" aria-modal="true">
    <section
      class="text-ink-soft flex w-full max-w-sm flex-col items-center gap-3 rounded-device bg-white p-6 text-center shadow-device opacity-0 animate-in"
    >
      <MedalIcon class="h-20 w-16 animate-pop" />
      <div class="uppercase text-success text-3xl font-medium">{{ $t('WIN_TITLE') }}</div>
      <div class="score text-xl font-medium">
        <span class="score-star">★</span>
        <span>{{ $t('WIN_SCORED', { score: scores }) }}</span>
      </div>
      <div class="text-xl font-medium">
        {{ nextLevel ? $t('WIN_NEXT_LEVEL') : $t('WIN_VERY_GOOD') }}
      </div>
      <div class="mt-3 w-full font-medium">
        <button
          v-if="nextLevel"
          type="button"
          class="key mb-2 text-lg w-full text-center flex flex-col justify-center bg-ocean-100"
          :data-key="nextLevel.colorKey"
          @click="emit('nextLevel')"
        >
          <span class="uppercase">{{ $t('WIN_GO_TO', { level: $t(nextLevel.label) }) }}</span>
          <span v-if="nextLevel.description" class="text-xs font-normal">{{ $t(nextLevel.description) }}</span>
        </button>
        <button
          v-if="nextLevel"
          type="button"
          class="key text-lg font-normal w-full text-center flex flex-col justify-center text-ink-soft"
          @click="emit('continue')"
        >
          <span class="uppercase">{{ $t('WIN_STAY', { level: $t(currentLevel.label) }) }}</span>
        </button>
        <button
          v-else
          type="button"
          class="key text-lg w-full text-center uppercase bg-ocean-100"
          data-key="1"
          @click="emit('continue')"
        >
          {{ $t('WIN_CONTINUE') }}
        </button>
      </div>
    </section>
  </div>
</template>
