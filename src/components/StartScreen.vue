<script setup lang="ts">
import TitleBadge from '@/components/TitleBadge.vue'
import { type GameLevel, useStore } from '@/stores/main'

const emit = defineEmits<{
  (e: 'setLevel', level: GameLevel): void
}>()

const store = useStore()
</script>

<template>
  <section class="text-ink-soft flex flex-1 flex-col items-center justify-center gap-1">
    <div class="text-xl font-medium opacity-0 animate-in [animation-delay:calc(200ms)]">
      {{ $t('START_INSTRUCTIONS_1') }}
    </div>
    <div class="text-xl font-medium opacity-0 animate-in [animation-delay:calc(400ms)]">
      {{ $t('START_INSTRUCTIONS_2') }}
      <TitleBadge />
    </div>

    <div class="w-2/3 mt-16 font-medium opacity-0 animate-in [animation-delay:calc(600ms)]">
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
