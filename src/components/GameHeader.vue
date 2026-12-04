<script setup lang="ts">
import type { GameLevelInfo } from '@/stores/main'
import TitleBadge from '@/components/TitleBadge.vue'

defineProps<{
  isPlaying: boolean
  correct: boolean
  wrong: boolean
  levelInfo: GameLevelInfo
  scores: number
}>()
</script>

<template>
  <header class="flex items-center justify-between gap-3 opacity-0 animate-in [animation-delay:calc(100ms)]">
    <h1 class="title">
      <span class="flex flex-col gap-1">
        <span>{{ $t('APP_TITLE') }}</span>
        <span class="text-xs font-medium uppercase text-(--pair)" :data-key="levelInfo.colorKey">
          {{ $t(levelInfo.label) }}
        </span>
      </span>
      <TitleBadge />
    </h1>
    <div class="score">
      <span class="score-star" :class="{ 'is-celebrating': correct, 'is-failing': wrong }">★</span
      ><span id="score">{{ scores }}</span>
    </div>
  </header>
</template>
