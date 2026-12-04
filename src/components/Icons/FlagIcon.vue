<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ locale: string }>()

const flags = import.meta.glob<string>('@/assets/flags/*.svg', { eager: true, query: '?url', import: 'default' })

const src = computed(() => flags[`/src/assets/flags/${props.locale}.svg`])
</script>

<template>
  <img v-if="src" :src="src" alt="" class="object-cover" />
  <span
    v-else
    class="grid place-items-center bg-white/30 text-[10px] font-semibold leading-none text-white uppercase"
    aria-hidden="true"
  >
    {{ locale }}
  </span>
</template>
