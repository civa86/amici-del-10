<script setup lang="ts">
defineProps<{
  wrong: boolean
  wait: boolean
  answer: number
  num: number
}>()
</script>

<template>
  <button
    class="key"
    :class="{
      'is-correct': !wrong && num === answer && wait,
      'is-wrong': wrong && num === answer && wait
    }"
    :data-key="num"
  >
    {{ num }}
  </button>
</template>
