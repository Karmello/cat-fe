import { AxiosRequestConfig } from 'axios'

import { X_AUTH_TOKEN } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { httpRequest } from 'client/store/actions'
import { useLocalStorage } from 'client/hooks'

export default (config: AxiosRequestConfig) => {
  const { getItem } = useLocalStorage()
  const { dispatch, getState } = getStore()
  const { environment } = getState()

  config.start = Date.now()

  // reading current token
  const token = getItem(X_AUTH_TOKEN)

  // sending token as header if api call
  if (token && config.url.includes(environment.API_PATH)) {
    config.headers[String(X_AUTH_TOKEN)] = token
  }

  dispatch(httpRequest(config))
  return config
}
