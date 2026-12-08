import { ref } from 'vue'
import { defineStore } from 'pinia'
import * as Tone from 'tone'

Tone.setContext(new Tone.Context({ latencyHint: 'interactive', lookAhead: 0 }))

const SCHEDULE_AHEAD = 0.03

export const useSoundsStore = defineStore('sounds', () => {
  const gameOverDuration = 1400
  const muted = ref(false)

  let successSynth: Tone.PolySynth | null = null
  let errorSynth: Tone.PolySynth | null = null
  let gameOverSynth: Tone.PolySynth | null = null

  let ready = false

  const init = async () => {
    if (ready && Tone.getContext().state === 'running') return
    await Tone.start()
    Tone.getDestination().mute = muted.value
    if (!successSynth) {
      successSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'triangle' },
        envelope: { attack: 0.01, decay: 0.1, sustain: 0.1, release: 0.25 }
      }).toDestination()
      successSynth.volume.value = -8
    }
    if (!errorSynth) {
      const distortion = new Tone.Distortion(1).toDestination()
      errorSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'sawtooth' },
        envelope: { attack: 0.002, decay: 0.1, sustain: 0.8, release: 0.05 }
      }).connect(distortion)
      errorSynth.volume.value = -12
    }
    if (!gameOverSynth) {
      const reverb = new Tone.Freeverb({ roomSize: 0.85, dampening: 2500, wet: 0.4 }).toDestination()
      gameOverSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'triangle' },
        envelope: { attack: 0.03, decay: 0.4, sustain: 0.4, release: 1.5 }
      }).connect(reverb)
      gameOverSynth.volume.value = -10
    }
    ready = true
  }

  if (typeof window !== 'undefined') {
    const unlock = () => {
      init()
      if (ready) {
        window.removeEventListener('pointerdown', unlock, true)
        window.removeEventListener('touchend', unlock, true)
      }
    }
    window.addEventListener('pointerdown', unlock, true)
    window.addEventListener('touchend', unlock, true)
  }

  const playGameOver = async () => {
    if (muted.value) return
    await init()
    if (!gameOverSynth) return
    const now = Tone.now() + SCHEDULE_AHEAD
    gameOverSynth.triggerAttackRelease('E4', 0.2, now)
    gameOverSynth.triggerAttackRelease('D4', 0.2, now + 0.2)
    gameOverSynth.triggerAttackRelease('C4', 0.2, now + 0.4)
    gameOverSynth.triggerAttackRelease(['A3', 'E3', 'C3'], 0.8, now + 0.6)
  }

  const playSuccess = async () => {
    if (muted.value) return
    await init()
    const now = Tone.now() + SCHEDULE_AHEAD
    successSynth?.triggerAttackRelease('E5', 0.05, now)
    successSynth?.triggerAttackRelease('A5', 0.1, now + 0.07)
  }

  const playWin = async () => {
    if (muted.value) return
    await init()
    const now = Tone.now() + SCHEDULE_AHEAD
    successSynth?.triggerAttackRelease('C5', '16n', now)
    successSynth?.triggerAttackRelease('E5', '16n', now + 0.1)
    successSynth?.triggerAttackRelease('G5', '16n', now + 0.2)
    successSynth?.triggerAttackRelease(['C6', 'E6'], '4n', now + 0.3)
  }

  const playError = async () => {
    if (muted.value) return
    await init()
    const now = Tone.now() + SCHEDULE_AHEAD
    errorSynth?.triggerAttackRelease(['F2'], 0.3, now)
  }

  const toggleMute = () => {
    muted.value = !muted.value
    Tone.getDestination().mute = muted.value
  }

  return {
    // STATE
    muted,
    gameOverDuration,

    // ACTIONS
    playSuccess,
    playWin,
    playError,
    playGameOver,
    toggleMute
  }
})
