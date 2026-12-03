<script setup lang="ts">
defineProps<{
  correct: boolean
  wrong: boolean
  colorCode: number
  modelValue: number
}>()
</script>

<template>
  <section
    id="display"
    class="display text-ink-soft flex flex-1 flex-col items-center justify-center gap-4"
    :class="{ 'is-celebrating': correct, 'is-failing': wrong }"
  >
    <div id="number" class="number" :data-n="colorCode" aria-live="polite">{{ modelValue }}</div>
  </section>
</template>
