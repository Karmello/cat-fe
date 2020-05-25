import { X_AUTH_TOKEN } from 'shared/utils/index'

export default () => window.localStorage.getItem(X_AUTH_TOKEN)
