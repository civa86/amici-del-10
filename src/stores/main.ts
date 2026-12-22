import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'
import { availableLocales, DEFAULT_LOCALE, getBrowserLocale, i18n, isAvailableLocale } from '@/i18n'
import { createRandomPicker } from '@/utils'
import { useSoundsStore } from '@/stores/sounds'

// fade time constant
const FADE_IN_MS = 500

enum GameState {
  START,
  PLAY,
  PAUSE,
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
  winScore: number
  timeLimit?: number
}

const GAME_LEVELS: Record<GameLevel, GameLevelInfo> = {
  [GameLevel.EASY]: {
    level: GameLevel.EASY,
    label: 'DIFFICULTY_EASY',
    description: 'DIFFICULTY_EASY_DESCRIPTION',
    colorKey: 2,
    winScore: 10
  },
  [GameLevel.NORMAL]: { level: GameLevel.NORMAL, label: 'DIFFICULTY_NORMAL', colorKey: 1, winScore: 15 },
  [GameLevel.HARD]: {
    level: GameLevel.HARD,
    label: 'DIFFICULTY_HARD',
    description: 'DIFFICULTY_HARD_DESCRIPTION',
    colorKey: 3,
    winScore: 20,
    timeLimit: 5000
  }
}

const nextValue = createRandomPicker(1, 10)
const nextColor = createRandomPicker(0, 9)

export const useStore = defineStore('counter', () => {
  const sounds = useSoundsStore()
  const appVersion = ref(import.meta.env.VITE_APP_VERSION)
  const gameState = ref<GameState>(GameState.START)
  const gameLevel = ref<GameLevel>(GameLevel.NORMAL)
  const currentValue = ref(-1)
  const colorCode = ref(-1)
  const answer = ref(-1)
  const scores = ref(0)
  const isAnswering = ref(false)
  const correctAnswer = ref(false)
  const wrongAnswer = ref(false)
  const canRestart = ref(false)
  const restartDelay = ref(0)
  const timerKey = ref(0)
  const timerRunning = ref(false)
  const winDismissed = ref(false)
  let responseTimer: ReturnType<typeof setTimeout> | undefined
  const gameLevels: Array<GameLevelInfo> = Object.values(GAME_LEVELS)
  const storedLocale = useStorage<string | null>('locale', null)
  const locale = ref<string>(
    storedLocale.value && isAvailableLocale(storedLocale.value)
      ? storedLocale.value
      : (getBrowserLocale() ?? DEFAULT_LOCALE)
  )

  const applyLocale = (value: string) => {
    locale.value = value
    i18n.global.locale.value = value
    document.documentElement.lang = value
  }

  const setLocale = (value: string) => {
    if (!isAvailableLocale(value)) return
    storedLocale.value = value
    applyLocale(value)
  }

  const nextLocale = () => {
    const index = availableLocales.indexOf(locale.value)
    setLocale(availableLocales[(index + 1) % availableLocales.length] ?? DEFAULT_LOCALE)
  }

  applyLocale(locale.value)

  const currentLevel = computed(() => GAME_LEVELS[gameLevel.value])
  const isStart = computed(() => Boolean(gameState.value === GameState.START))
  const isPlaying = computed(() =>
    Boolean(
      gameState.value === GameState.PLAY || gameState.value === GameState.PAUSE || gameState.value === GameState.WAIT
    )
  )
  const isPaused = computed(() => Boolean(gameState.value === GameState.PAUSE))
  const nextLevel = computed<GameLevelInfo | undefined>(() => GAME_LEVELS[(gameLevel.value + 1) as GameLevel])
  const isGameOver = computed(() => Boolean(gameState.value === GameState.GAME_OVER))

  const stopTimer = () => {
    clearTimeout(responseTimer)
    responseTimer = undefined
    timerRunning.value = false
  }

  const startTimer = () => {
    stopTimer()
    const { timeLimit } = currentLevel.value
    if (!timeLimit) return
    timerKey.value++
    timerRunning.value = true
    responseTimer = setTimeout(timeOut, timeLimit)
  }

  const showNextValue = () => {
    currentValue.value = nextValue()
    colorCode.value = currentLevel.value.level === GameLevel.EASY ? currentValue.value : nextColor()
    startTimer()
  }

  const gameOver = () => {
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

  const timeOut = () => {
    timerRunning.value = false
    if (gameState.value !== GameState.PLAY || isAnswering.value) return
    isAnswering.value = true
    answer.value = -1
    gameOver()
  }

  const startGame = (level: GameLevel) => {
    if (gameState.value === GameState.START) {
      gameLevel.value = level
      gameState.value = GameState.PLAY
      showNextValue()
    }
  }

  const resetState = () => {
    stopTimer()
    currentValue.value = -1
    colorCode.value = -1
    answer.value = -1
    scores.value = 0
    isAnswering.value = false
    correctAnswer.value = false
    wrongAnswer.value = false
    canRestart.value = false
    restartDelay.value = 0
    winDismissed.value = false
  }

  const restartGame = () => {
    if (gameState.value === GameState.GAME_OVER && canRestart.value) {
      resetState()
      gameState.value = GameState.PLAY
      showNextValue()
    }
  }

  const continueGame = () => {
    if (gameState.value !== GameState.PAUSE) return
    winDismissed.value = true
    gameState.value = GameState.PLAY
    showNextValue()
  }

  const goToNextLevel = () => {
    if (gameState.value !== GameState.PAUSE || !nextLevel.value) return
    const { level } = nextLevel.value
    resetState()
    gameState.value = GameState.START
    startGame(level)
  }

  const restartApp = () => {
    if (isAnswering.value) return
    resetState()
    gameState.value = GameState.START
  }

  const submitReponse = (responseNumber: number) => {
    if (gameState.value === GameState.PLAY && isAnswering.value === false) {
      stopTimer()
      answer.value = responseNumber
      isAnswering.value = true
      if (currentValue.value + responseNumber === 10) {
        // Right Response: next turn
        correctAnswer.value = true
        sounds.playSuccess()
        scores.value++
        setTimeout(() => {
          correctAnswer.value = false
          isAnswering.value = false
          if (scores.value === currentLevel.value.winScore && !winDismissed.value) {
            gameState.value = GameState.PAUSE
            sounds.playWin()
          } else {
            showNextValue()
          }
        }, 600)
      } else {
        // Wrong Response: game over
        gameOver()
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
    timerKey,
    timerRunning,
    locale,
    availableLocales,

    // GETTERS
    currentLevel,
    isStart,
    isPlaying,
    isPaused,
    isGameOver,
    nextLevel,
    isAnswering,
    colorCode,

    // ACTIONS
    nextLocale,
    startGame,
    restartGame,
    continueGame,
    goToNextLevel,
    restartApp,
    submitReponse
  }
})
