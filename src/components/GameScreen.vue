<script setup lang="ts">
defineProps<{
  correct: boolean
  wrong: boolean
  modelValue: number
}>()
</script>

<template>
  <section
    id="display"
    class="display text-ink-soft flex flex-1 flex-col items-center justify-center gap-4"
    :class="{ 'is-celebrating': correct, 'is-failing': wrong }"
  >
    <div id="number" class="number" :data-n="modelValue" aria-live="polite">{{ modelValue }}</div>
  </section>
</template>
