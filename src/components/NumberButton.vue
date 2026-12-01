<script setup lang="ts">
defineProps<{
  wrong: boolean
  wait: boolean
  answer: number
  num: number
}>()
</script>

<template>
  <div
    class="rounded border border-[rgba(125,250,176,0.28)] bg-[rgba(125,250,176,0.04)] text-2xl text-center"
    :class="{
      'opacity-80': num !== answer && wait,
      '[box-shadow:0_0_8px_2px_rgba(99,240,160,0.65)]': !wrong && num === answer && wait,
      'border-[rgba(125,250,176,0.28)]': !wrong,
      'border-[rgba(232,35,35,0.68)]': wrong && num !== answer,
      'border-[rgba(232,35,35,0.68)] [box-shadow:0_0_8px_2px_rgba(232,35,35,0.85)]': wrong && num === answer
    }"
  >
    <div
      class="p-4"
      :class="{
        '[box-shadow:0_0_8px_2px_rgba(232,35,35,0.85)]': wrong && num === answer
      }"
    >
      {{ num }}
    </div>
  </div>
</template>
