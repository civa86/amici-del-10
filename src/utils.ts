export const getRandomInt = (min: number, max: number): number => {
  const minCeiled = Math.ceil(min)
  const maxFloored = Math.floor(max)
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled) // The maximum is inclusive and the minimum is inclusive
}

export const createRandomPicker = (min: number, max: number, memory = 2) => {
  let history: Array<number> = []

  return (): number => {
    const values = Array.from({ length: max - min + 1 }, (_, i) => min + i)
    const candidates = values.filter(value => !history.includes(value))
    const pool = candidates.length > 0 ? candidates : values
    const value = pool[getRandomInt(0, pool.length - 1)] ?? min
    history = [...history, value].slice(-memory)
    return value
  }
}
