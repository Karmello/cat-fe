export default (key: string) => {
  let token

  try {
    token = window.localStorage.getItem(key)
  } catch {
    token = null
  }

  return token
}
