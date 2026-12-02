import { ref } from 'vue'
import { defineStore } from 'pinia'
import * as Tone from 'tone'

export const useSoundsStore = defineStore('sounds', () => {
  const gameOverDuration = 1750
  const muted = ref(false)

  let successSynth: Tone.PolySynth | null = null
  let errorSynth: Tone.PolySynth | null = null
  let gameOverSynth: Tone.PolySynth | null = null
  let padSynth: Tone.PolySynth | null = null
  let padLoop: Tone.Sequence | null = null
  const isMusicPlaying = ref(false)

  const PROGRESSION = [
    ['A2', 'E3', 'A3', 'C4'],
    ['F2', 'C3', 'F3', 'A3'],
    ['D3', 'A3', 'D4', 'F4'],
    ['E2', 'B2', 'E3', 'G#3']
  ]

  const PULSES: Array<[Array<string>, number]> = PROGRESSION.flatMap(chord =>
    [1, 0.45, 0.7, 0.45, 0.9, 0.45, 0.7, 0.45].map((velocity): [Array<string>, number] => [chord, velocity])
  )

  const init = async () => {
    await Tone.start()
    Tone.getDestination().mute = muted.value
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

  const initMusic = () => {
    if (padLoop) return
    const reverb = new Tone.Freeverb({ roomSize: 0.6, dampening: 2500, wet: 0.2 }).toDestination()
    const filter = new Tone.Filter(1400, 'lowpass').connect(reverb)

    padSynth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sawtooth' },
      envelope: { attack: 0.005, decay: 0.12, sustain: 0.25, release: 0.1 }
    }).connect(filter)
    padSynth.volume.value = -24

    padLoop = new Tone.Sequence(
      (time, index) => {
        const pulse = PULSES[index]
        if (pulse) padSynth?.triggerAttackRelease(pulse[0], '16n', time, pulse[1])
      },
      PULSES.map((_, index) => index),
      '8n'
    )
  }

  const startMusic = async () => {
    if (isMusicPlaying.value) return
    await init()
    initMusic()
    const transport = Tone.getTransport()
    transport.bpm.value = 120
    padLoop?.start(0)
    transport.start()
    isMusicPlaying.value = true
  }

  const stopMusic = () => {
    if (!isMusicPlaying.value) return
    const transport = Tone.getTransport()
    transport.stop()
    padSynth?.releaseAll()
    isMusicPlaying.value = false
  }

  const playGameOver = async () => {
    if (muted.value) return
    await init()
    if (!gameOverSynth) {
      const reverb = new Tone.Freeverb({ roomSize: 0.85, dampening: 2500, wet: 0.4 }).toDestination()
      gameOverSynth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'triangle' },
        envelope: { attack: 0.03, decay: 0.4, sustain: 0.4, release: 1.5 }
      }).connect(reverb)
      gameOverSynth.volume.value = -10
    }
    const now = Tone.now()
    gameOverSynth.triggerAttackRelease('E4', 0.25, now)
    gameOverSynth.triggerAttackRelease('D4', 0.25, now + 0.25)
    gameOverSynth.triggerAttackRelease('C4', 0.25, now + 0.5)
    gameOverSynth.triggerAttackRelease(['A3', 'E3', 'C3'], 1, now + 0.75)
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
    Tone.getDestination().mute = muted.value
  }

  return {
    // STATE
    muted,
    gameOverDuration,

    // ACTIONS
    playSuccess,
    playError,
    playGameOver,
    startMusic,
    stopMusic,
    toggleMute
  }
})
