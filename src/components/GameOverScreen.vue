<script setup lang="ts">
defineProps<{
  scores: number
  restartDelay: number
}>()
</script>

<template>
  <section class="text-ink-soft flex flex-1 flex-col items-center justify-center gap-4">
    <div class="uppercase text-error text-3xl font-medium opacity-0 animate-in [animation-delay:calc(200ms)]">
      {{ $t('GAME_OVER_YOU_LOOSE') }}
    </div>
    <div class="text-xl font-medium opacity-0 animate-in [animation-delay:calc(400ms)]">
      <div class="score">
        <span class="score-star">★</span>
        <span>{{ $t('GAME_OVER_TOTALIZED') }}</span>
        <span id="score">{{ scores }}</span>
        <span>{{ $t('SCORES') }}</span>
      </div>
    </div>
    <div
      class="uppercase text-4xl text-friend-2 font-medium mt-8 text-center opacity-0 animate-in"
      :style="{ animationDelay: `${restartDelay}ms` }"
    >
      {{ $t('TRY_AGAIN') }}
    </div>
  </section>
</template>
