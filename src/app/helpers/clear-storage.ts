const window = globalThis
const storage = window.localStorage

export const clearStorage = () => {
  storage.clear()
}
