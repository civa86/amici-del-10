import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { createRandomPicker } from '@/utils'
import { useSoundsStore } from '@/stores/sounds'

const FADE_IN_MS = 500

enum GameState {
  START,
  PLAY,
  WAIT,
  FINISH,
  GAME_OVER
}

export enum GameLevel {
  EASY,
  NORMAL,
  HARD
}

export type GameLevelInfo = {
  level: GameLevel
  label: string
  description?: string
  colorKey: number
}

const GAME_LEVELS: Record<GameLevel, GameLevelInfo> = {
  [GameLevel.EASY]: { level: GameLevel.EASY, label: 'facile', description: 'I colori ti aiutano', colorKey: 2 },
  [GameLevel.NORMAL]: { level: GameLevel.NORMAL, label: 'normale', colorKey: 1 },
  [GameLevel.HARD]: { level: GameLevel.HARD, label: 'difficile', description: 'corri contro il tempo', colorKey: 3 }
}

const nextValue = createRandomPicker(1, 10)
const nextColor = createRandomPicker(0, 9)

export const useStore = defineStore('counter', () => {
  const sounds = useSoundsStore()
  const appVersion = ref(import.meta.env.VITE_APP_VERSION)
  const gameState = ref<GameState>(GameState.START)
  const gameLevel = ref<GameLevel>(GameLevel.NORMAL)
  const currentValue = ref(-1)
  const answer = ref(-1)
  const scores = ref(0)
  const isAnswering = ref(false)
  const correctAnswer = ref(false)
  const wrongAnswer = ref(false)
  const canRestart = ref(false)
  const restartDelay = ref(0)
  const gameLevels: Array<GameLevelInfo> = Object.values(GAME_LEVELS)

  const currentLevel = computed(() => GAME_LEVELS[gameLevel.value])
  const isStart = computed(() => Boolean(gameState.value === GameState.START))
  const isPlaying = computed(() => Boolean(gameState.value === GameState.PLAY || gameState.value === GameState.WAIT))
  const isGameOver = computed(() => Boolean(gameState.value === GameState.GAME_OVER))
  const colorCode = computed(() => (currentLevel.value.level === GameLevel.EASY ? currentValue.value : nextColor()))

  const startGame = (level: GameLevel) => {
    if (gameState.value === GameState.START) {
      gameLevel.value = level
      gameState.value = GameState.PLAY
      currentValue.value = nextValue()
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
      currentValue.value = nextValue()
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
          currentValue.value = nextValue()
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
    gameLevel,
    gameLevels,
    currentValue,
    answer,
    scores,
    correctAnswer,
    wrongAnswer,
    restartDelay,

    // GETTERS
    currentLevel,
    isStart,
    isPlaying,
    isGameOver,
    isAnswering,
    colorCode,

    // ACTIONS
    startGame,
    restartGame,
    restartApp,
    submitReponse
  }
})
