import { AxiosRequestConfig } from 'axios'

import { X_AUTH_TOKEN } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { httpRequest, toggleMakingRequest } from 'client/store/actions'
import { getLocalItem } from 'client/helpers'

export default (config: AxiosRequestConfig) => {
  //
  const { dispatch, getState } = getStore()
  const { environment } = getState()

  dispatch(toggleMakingRequest(true))

  config.start = Date.now()

  // reading current token
  const token = getLocalItem(X_AUTH_TOKEN)

  // sending token as header if api call
  if (token && config.url.includes(environment.API_PATH)) {
    config.headers[String(X_AUTH_TOKEN)] = token
  }

  dispatch(httpRequest(config))
  return config
}
