import { getStore } from 'client/store'
import { toggleLoading, httpRequest } from 'client/store/actions'

export default config => {
  //
  const { dispatch } = getStore()

  dispatch(toggleLoading(true))
  dispatch(httpRequest(config))

  return config
}
