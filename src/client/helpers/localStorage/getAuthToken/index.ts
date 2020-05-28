import { X_AUTH_TOKEN } from 'shared/utils/index'

export default () => {
  let token

  try {
    token = window.localStorage.getItem(X_AUTH_TOKEN)
  } catch {
    token = null
  }

  return token
}
