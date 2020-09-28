export default (key: string) => {
  let token

  try {
    token = window.localStorage.getItem(key)
  } catch {
    /* istanbul ignore next */
    token = null
  }

  return token
}
