export default () => {
  const getItem = (key: string): string | null => {
    let value: string
    try {
      value = window.localStorage.getItem(key)
    } catch (ex) {
      value = null
    }
    return value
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
