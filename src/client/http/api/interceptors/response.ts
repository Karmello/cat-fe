import { AxiosResponse } from 'axios'

import { X_AUTH_TOKEN } from 'atw-shared/utils'
import { setLocalItem, getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { httpResponse, toggleMakingRequest } from 'client/store/actions'

export default async (res: AxiosResponse) => {
  //
  const { dispatch } = getStore()

  await getDelayReqPromise(res)

  // reading token returned by api
  const token = res.headers && res.headers[String(X_AUTH_TOKEN)]

  // saving token to local storage
  if (token) setLocalItem(X_AUTH_TOKEN, token)

  dispatch(httpResponse(res))
  dispatch(toggleMakingRequest(false))

  return res
}
