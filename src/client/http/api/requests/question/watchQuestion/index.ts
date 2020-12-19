import { ApiUrlPath } from 'shared/utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { api } from 'client/http/index'

export default async (questionId: string): Promise<any> => {
  //
  const { getState } = getStore()
  const { API_PATH } = getState().environment

  const res = await Promise.all([
    api.put(API_PATH + ApiUrlPath.WatchQuestion, undefined, {
      params: {
        _id: questionId,
      },
    }),
    getDelayReqPromise(),
  ])

  return res[0]
}
