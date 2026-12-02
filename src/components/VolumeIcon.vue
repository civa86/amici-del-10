<script setup lang="ts">
defineProps<{ muted: boolean }>()
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />

    <path v-if="muted" d="m16 9 5 6" />
    <path v-if="muted" d="m21 9-5 6" />

    <path v-if="!muted" d="M15.5 8.5a5 5 0 0 1 0 7" />
    <path v-if="!muted" d="M18.5 5.5a9 9 0 0 1 0 13" />
  </svg>
</template>
