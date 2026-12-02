<script setup lang="ts">
import TitleBadge from '@/components/TitleBadge.vue'
</script>

<template>
  <section class="text-ink-soft flex flex-1 flex-col items-center justify-center gap-4">
    <p class="text-xl font-medium opacity-0 animate-in [animation-delay:calc(200ms)]">Leggi il numero sullo schermo</p>
    <p class="text-xl font-medium opacity-0 animate-in [animation-delay:calc(400ms)]">
      e trova il suo amico del <TitleBadge />
    </p>

    <div
      class="uppercase text-4xl text-friend-2 font-medium mt-8 text-center opacity-0 animate-in [animation-delay:calc(600ms)]"
    >
      inizia
    </div>
  </section>
</template>
