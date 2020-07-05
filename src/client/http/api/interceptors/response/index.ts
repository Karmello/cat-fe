import { AxiosResponse } from 'axios'

import { X_AUTH_TOKEN } from 'shared/utils/constants'
import { setAuthToken } from 'client/helpers/index'
import { getStore } from 'client/store'
import { httpResponse } from 'client/store/actions'

export default (res: AxiosResponse) => {
  //
  const { dispatch } = getStore()

  dispatch(httpResponse(res))

  const token = res.headers[X_AUTH_TOKEN]
  if (token) setAuthToken(token)

  return res
}
