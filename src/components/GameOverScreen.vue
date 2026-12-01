<script setup lang="ts">
const props = defineProps<{
  points: number
}>()
</script>
<template>
  <section
    class="min-w-0 h-full grow flex flex-col items-center justify-center gap-2.5 rounded border border-[rgba(125,250,176,0.28)] bg-[rgba(125,250,176,0.04)] px-3.5 py-3"
  >
    <div class="flex flex-col items-center justify-center text-fgdim">
      <div class="uppercase">
        <div class="text-warn mb-8 text-2xl text-center opacity-0 animate-in [animation-delay:calc(200ms)]">
          hai perso
        </div>

        <div class="m-0 text-md text-fgdim">
          <div class="opacity-0 animate-in [animation-delay:calc(400ms)]">
            hai totalizzato <span class="text-fg">{{ points }} punti</span>.
          </div>
          <div class="text-fg text-3xl mt-8 text-center opacity-0 animate-in [animation-delay:calc(800ms)]">
            riprova
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
