import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { storeUpdatedQuestion } from 'client/store/actions/index'
import { getDelayReqPromise } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'

export default async (questionId: string): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  const res = await Promise.all([
    api.put(API_PATH + ApiUrlPath.WatchQuestion, undefined, {
      params: {
        _id: questionId,
      },
    }),
    getDelayReqPromise(),
  ])

  dispatch(storeUpdatedQuestion((res[0] as AxiosResponse).data))

  return res[0]
}
