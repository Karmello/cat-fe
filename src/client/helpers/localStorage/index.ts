import { X_AUTH_TOKEN } from 'shared/utils/index'

export const getAuthToken = () => window.localStorage.getItem(X_AUTH_TOKEN)
export const setAuthToken = (value: string) => window.localStorage.setItem(X_AUTH_TOKEN, value)
export const removeAuthToken = () => window.localStorage.removeItem(X_AUTH_TOKEN)
