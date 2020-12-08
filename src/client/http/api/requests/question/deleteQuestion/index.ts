import { ApiUrlPath } from 'shared/utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { api } from 'client/http/index'
import { getStore } from 'client/store'

export default async (_id: string): Promise<any> => {
  //
  const { getState } = getStore()
  const { API_PATH } = getState().environment

  const res = await Promise.all([
    api.delete(API_PATH + ApiUrlPath.DeleteQuestion, {
      params: { _id },
    }),
    getDelayReqPromise(),
  ])

  return res[0]
}
