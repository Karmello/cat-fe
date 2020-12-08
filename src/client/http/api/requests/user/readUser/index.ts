import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeProfileUser } from 'client/store/actions'
import { api } from 'client/http/index'

export default async (_id: string): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  const res = await Promise.all([
    api.get(API_PATH + ApiUrlPath.ReadUser, {
      params: {
        _id,
      },
    }),
    getDelayReqPromise(),
  ])

  dispatch(storeProfileUser((res[0] as AxiosResponse).data))

  return res[0]
}
