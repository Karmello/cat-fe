const AUTH_TOKEN = 'auth_token'

export const getAuthToken = () => window.localStorage.getItem(AUTH_TOKEN)
export const setAuthToken = (value: string) => window.localStorage.setItem(AUTH_TOKEN, value)
export const removeAuthToken = () => window.localStorage.removeItem(AUTH_TOKEN)
