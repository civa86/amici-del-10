import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { getRandomInt } from '@/utils'
import { useSoundsStore } from '@/stores/sounds'

const FADE_IN_MS = 500

enum GameState {
  START,
  PLAY,
  WAIT,
  FINISH,
  GAME_OVER
}

export const useStore = defineStore('counter', () => {
  const sounds = useSoundsStore()
  const appVersion = ref(import.meta.env.VITE_APP_VERSION)
  const gameState = ref<GameState>(GameState.START)
  const currentValue = ref(-1)
  const answer = ref(-1)
  const scores = ref(0)
  const isAnswering = ref(false)
  const correctAnswer = ref(false)
  const wrongAnswer = ref(false)
  const canRestart = ref(false)
  const restartDelay = ref(0)

  const isStart = computed(() => Boolean(gameState.value === GameState.START))
  const isPlaying = computed(() => Boolean(gameState.value === GameState.PLAY || gameState.value === GameState.WAIT))
  const isGameOver = computed(() => Boolean(gameState.value === GameState.GAME_OVER))

  const startGame = () => {
    if (gameState.value === GameState.START) {
      gameState.value = GameState.PLAY
      currentValue.value = getRandomInt(1, 10)
    }
  }

  const resetState = () => {
    currentValue.value = -1
    answer.value = -1
    scores.value = 0
    isAnswering.value = false
    correctAnswer.value = false
    wrongAnswer.value = false
    canRestart.value = false
    restartDelay.value = 0
  }

  const restartGame = () => {
    if (gameState.value === GameState.GAME_OVER && canRestart.value) {
      resetState()
      currentValue.value = getRandomInt(1, 10)
      gameState.value = GameState.PLAY
    }
  }

  const restartApp = () => {
    if (isAnswering.value) return
    resetState()
    gameState.value = GameState.START
  }

  const submitReponse = (responseNumber: number) => {
    if (gameState.value === GameState.PLAY && isAnswering.value === false) {
      answer.value = responseNumber
      isAnswering.value = true
      if (currentValue.value + responseNumber === 10) {
        // Right Response: next turn
        correctAnswer.value = true
        sounds.playSuccess()
        scores.value++
        setTimeout(() => {
          correctAnswer.value = false
          currentValue.value = getRandomInt(1, 10)
          isAnswering.value = false
        }, 600)
      } else {
        // Wrong Response: game over
        wrongAnswer.value = true
        sounds.playError()
        setTimeout(() => {
          wrongAnswer.value = false
          gameState.value = GameState.GAME_OVER
          restartDelay.value = sounds.muted ? 600 : sounds.gameOverDuration - FADE_IN_MS
          canRestart.value = false
          setTimeout(() => {
            canRestart.value = true
          }, restartDelay.value + FADE_IN_MS)
          sounds.playGameOver()
          isAnswering.value = false
        }, 900)
      }
    }
  }

  return {
    // STATE
    appVersion,
    gameState,
    currentValue,
    answer,
    scores,
    correctAnswer,
    wrongAnswer,
    restartDelay,

    // GETTERS
    isStart,
    isPlaying,
    isGameOver,
    isAnswering,

    // ACTIONS
    startGame,
    restartGame,
    restartApp,
    submitReponse
  }
})
