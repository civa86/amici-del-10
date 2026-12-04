<script setup lang="ts">
import TitleBadge from '@/components/TitleBadge.vue'
import { type GameLevel, useStore } from '@/stores/main'

const emit = defineEmits<{
  (e: 'setLevel', level: GameLevel): void
}>()

const store = useStore()
</script>

<template>
  <section class="text-ink-soft grid flex-1 grid-rows-[1fr_auto_1fr] justify-items-center">
    <div class="mt-[clamp(1.5rem,7dvh,6rem)] flex flex-col items-center gap-1 text-center">
      <div class="text-xl font-medium opacity-0 animate-in [animation-delay:calc(200ms)]">
        {{ $t('START_INSTRUCTIONS_1') }}
      </div>
      <div class="text-xl font-medium opacity-0 animate-in [animation-delay:calc(400ms)]">
        {{ $t('START_INSTRUCTIONS_2') }}
        <TitleBadge />
      </div>
    </div>

    <div class="w-2/3 font-medium opacity-0 animate-in [animation-delay:calc(600ms)]">
      <div class="mb-4 text-2xl text-center uppercase">{{ $t('DIFFICULTY') }}</div>
      <button
        v-for="info in store.gameLevels"
        :key="info.level"
        type="button"
        class="key mb-2 last:mb-0 text-lg w-full text-center flex flex-col justify-center"
        :data-key="info.colorKey"
        @click="emit('setLevel', info.level)"
      >
        <span class="uppercase">{{ $t(info.label) }}</span>
        <span v-if="info.description" class="text-xs font-normal">{{ $t(info.description) }}</span>
      </button>
    </div>
  </section>
</template>
