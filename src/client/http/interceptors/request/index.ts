import { AxiosRequestConfig } from 'axios'

import { X_AUTH_TOKEN } from 'shared/utils/index'
import { getStore } from 'client/store'
import { toggleLoading, httpRequest } from 'client/store/actions'
import { getAuthToken } from 'client/helpers/index'

export default (config: AxiosRequestConfig) => {
  //
  const { dispatch } = getStore()

  dispatch(toggleLoading(true))

  const token = getAuthToken()
  if (token) config.headers[X_AUTH_TOKEN] = token
  dispatch(httpRequest(config))

  return config
}
