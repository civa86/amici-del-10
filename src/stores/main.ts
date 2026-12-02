import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { getRandomInt } from '@/utils'
import { useSoundsStore } from '@/stores/sounds'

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

  const isStart = computed(() => Boolean(gameState.value === GameState.START))
  const isPlaying = computed(() => Boolean(gameState.value === GameState.PLAY || gameState.value === GameState.WAIT))
  const isGameOver = computed(() => Boolean(gameState.value === GameState.GAME_OVER))

  const startGame = () => {
    if (gameState.value === GameState.START) {
      gameState.value = GameState.PLAY
      currentValue.value = getRandomInt(1, 10)
    }
  }

  const restartGame = () => {
    if (gameState.value === GameState.GAME_OVER) {
      answer.value = -1
      scores.value = 0
      isAnswering.value = false
      correctAnswer.value = false
      wrongAnswer.value = false

      currentValue.value = getRandomInt(1, 10)
      gameState.value = GameState.PLAY
    }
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

    // GETTERS
    isStart,
    isPlaying,
    isGameOver,
    isAnswering,

    // ACTIONS
    startGame,
    restartGame,
    submitReponse
  }
})
