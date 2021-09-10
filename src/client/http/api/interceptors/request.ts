import { AxiosRequestConfig } from 'axios'

import { X_AUTH_TOKEN } from 'shared/utils/index'
import { getStore } from 'client/store/index'
import { httpRequest, toggleMakingRequest } from 'client/store/actions/index'
import { getLocalItem } from 'client/helpers/index'

export default (config: AxiosRequestConfig) => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app } = getState()

  if (app && app.isMakingRequest) return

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
