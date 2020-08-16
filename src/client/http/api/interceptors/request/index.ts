import { AxiosRequestConfig } from 'axios'

import { X_AUTH_TOKEN } from 'shared/utils/index'
import { getStore } from 'client/store'
import { toggleLoading, httpRequest } from 'client/store/actions'
import { getAuthToken } from 'client/helpers/index'

export default (config: AxiosRequestConfig) => {
  //
  const { dispatch, getState } = getStore()
  const { API_URL } = getState().environment

  // dispatch(toggleLoading(true))

  const token = getAuthToken()
  if (token && config.url.includes(API_URL)) config.headers[X_AUTH_TOKEN] = token
  dispatch(httpRequest(config))

  return config
}
