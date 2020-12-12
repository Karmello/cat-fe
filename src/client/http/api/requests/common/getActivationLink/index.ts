import { ApiUrlPath } from 'shared/utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { api } from 'client/http/index'

export default async (): Promise<any> => {
  //
  const { getState } = getStore()
  const { API_PATH } = getState().environment

  const res = await Promise.all([
    api.get(API_PATH + ApiUrlPath.GetActivationLink),
    getDelayReqPromise(),
  ])

  return res[0]
}
