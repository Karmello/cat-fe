import { AxiosResponse } from 'axios'

import { X_AUTH_TOKEN } from 'shared/utils/index'
import { setLocalItem, getDelayReqPromise } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { httpResponse, toggleMakingRequest } from 'client/store/actions/index'

export default async (res: AxiosResponse) => {
  //
  const { dispatch } = getStore()

  await getDelayReqPromise(res)

  dispatch(toggleMakingRequest(false))

  // reading token returned by api
  const token = res.headers && res.headers[String(X_AUTH_TOKEN)]

  // saving token to local storage
  if (token) setLocalItem(X_AUTH_TOKEN, token)

  dispatch(httpResponse(res))
  return res
}
