import { ref } from 'vue'
import { defineStore } from 'pinia'
import * as Tone from 'tone'

export const useSoundsStore = defineStore('sounds', () => {
  const muted = ref(false)

  let successSynth: Tone.PolySynth | null = null
  let errorSynth: Tone.PolySynth | null = null

  const init = async () => {
    await Tone.start()
    if (!successSynth) {
      successSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'triangle' },
        envelope: { attack: 0.005, decay: 0.15, sustain: 0.1, release: 0.4 }
      }).toDestination()
      successSynth.volume.value = 0
    }
    if (!errorSynth) {
      const distortion = new Tone.Distortion(1).toDestination()
      errorSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'sawtooth' },
        envelope: { attack: 0.002, decay: 0.1, sustain: 0.8, release: 0.05 }
      }).connect(distortion)
      errorSynth.volume.value = -12
    }
  }

  const playSuccess = async () => {
    if (muted.value) return
    await init()
    const now = Tone.now()
    successSynth?.triggerAttackRelease('E5', '16n', now)
    successSynth?.triggerAttackRelease('A5', '8n', now + 0.1)
  }

  const playError = async () => {
    if (muted.value) return
    await init()
    const now = Tone.now()
    errorSynth?.triggerAttackRelease(['F2'], 0.3, now)
  }

  const toggleMute = () => {
    muted.value = !muted.value
  }

  return {
    // STATE
    muted,

    // ACTIONS
    playSuccess,
    playError,
    toggleMute
  }
})
