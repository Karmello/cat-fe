import { AxiosResponse } from 'axios'

import { X_AUTH_TOKEN } from 'atw-shared/utils'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { httpResponse } from 'client/store/actions'
import { useLocalStorage } from 'client/hooks'

export default async (res: AxiosResponse) => {
  const { setItem } = useLocalStorage()
  const { dispatch } = getStore()

  await getDelayReqPromise(res)

  // reading token returned by api
  const token = res.headers && res.headers[String(X_AUTH_TOKEN)]

  // saving token to local storage
  if (token) setItem(X_AUTH_TOKEN, token)

  dispatch(httpResponse(res))

  return res
}
