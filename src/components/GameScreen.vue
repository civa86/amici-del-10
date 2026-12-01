<script setup lang="ts">
defineProps<{
  correct: boolean
  wrong: boolean
  modelValue: number
}>()
</script>

<template>
  <section
    class="min-w-0 h-full grow flex flex-col items-center justify-center gap-2.5 rounded border bg-[rgba(125,250,176,0.04)] px-3.5 py-3"
    :class="{
      'border-[rgba(125,250,176,0.28)]': !wrong,
      'border-[rgba(232,35,35,0.68)]': wrong
    }"
  >
    <div class="flex flex-col items-center justify-center text-fgdim">
      <div
        class="text-9xl grow"
        :class="{
          'text-error wrong [text-shadow:0_0_8px_2px_rgba(232,35,35,0.85)]': wrong === true,
          'text-fg animate-heartbeat [text-shadow:0_0_6px_rgba(125,250,176,0.55)]': correct === true,
          'text-fg': correct !== true && wrong !== true
        }"
      >
        {{ modelValue }}
      </div>
    </div>
  </section>
</template>
