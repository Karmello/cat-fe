import { AxiosResponse } from 'axios'

import { X_AUTH_TOKEN } from 'shared/utils/constants'
import { setLocalItem } from 'client/helpers/index'
import { getStore } from 'client/store'
import { httpResponse } from 'client/store/actions'

export default (res: AxiosResponse) => {
  //
  const { dispatch } = getStore()

  dispatch(httpResponse(res))

  const token = res.headers && res.headers[String(X_AUTH_TOKEN)]
  if (token) setLocalItem(X_AUTH_TOKEN, token)

  return res
}
