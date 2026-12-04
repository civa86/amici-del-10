<script setup lang="ts">
defineProps<{
  scores: number
  restartDelay: number
}>()
</script>

<template>
  <section class="text-ink-soft flex flex-1 flex-col items-center justify-center gap-4">
    <div class="uppercase text-error text-3xl font-medium opacity-0 animate-in [animation-delay:calc(200ms)]">
      hai perso
    </div>
    <div class="text-xl font-medium opacity-0 animate-in [animation-delay:calc(400ms)]">
      <div class="score">
        <span class="score-star">★</span>
        <span>hai totalizzato</span>
        <span id="score">{{ scores }}</span>
        <span>punti</span>
      </div>
    </div>
    <div
      class="uppercase text-4xl text-friend-2 font-medium mt-8 text-center opacity-0 animate-in"
      :style="{ animationDelay: `${restartDelay}ms` }"
    >
      riprova
    </div>
  </section>
</template>
