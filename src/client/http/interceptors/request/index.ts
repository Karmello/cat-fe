import { AxiosRequestConfig } from 'axios'
import { getStore } from 'client/store'
import { toggleLoading, httpRequest } from 'client/store/actions'

export default (config: AxiosRequestConfig) => {
  //
  const { dispatch } = getStore()

  dispatch(toggleLoading(true))
  dispatch(httpRequest(config))

  return config
}
