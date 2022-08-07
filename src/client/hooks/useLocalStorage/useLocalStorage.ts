export default () => {
  const getItem = (key: string): string | null => {
    let token: string
    try {
      token = window.localStorage.getItem(key)
    } catch {
      token = null
    }
    return token
  }

  const setItem = (key: string, value: string): void => {
    window.localStorage.setItem(key, value)
  }

  const removeItem = (key: string) => {
    window.localStorage.removeItem(key)
  }

  return {
    getItem,
    setItem,
    removeItem,
  }
}
