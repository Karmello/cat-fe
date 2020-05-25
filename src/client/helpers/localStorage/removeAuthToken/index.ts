import { X_AUTH_TOKEN } from 'shared/utils/index'

export default () => window.localStorage.removeItem(X_AUTH_TOKEN)
