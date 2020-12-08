import { AxiosRequestConfig } from 'axios'

import { X_AUTH_TOKEN } from 'shared/utils/index'
import { getStore } from 'client/store'
import { httpRequest } from 'client/store/actions'
import { getLocalItem } from 'client/helpers/index'

export default (config: AxiosRequestConfig) => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  const token = getLocalItem(X_AUTH_TOKEN)
  if (token && config.url.includes(API_PATH)) config.headers[String(X_AUTH_TOKEN)] = token
  dispatch(httpRequest(config))

  return config
}
