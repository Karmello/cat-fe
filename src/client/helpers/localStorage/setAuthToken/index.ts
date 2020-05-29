import { X_AUTH_TOKEN } from 'shared/utils/index'

export default (value: string) => window.localStorage.setItem(X_AUTH_TOKEN, value)
