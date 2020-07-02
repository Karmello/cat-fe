import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import axios from 'client/http'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeProfileUser } from 'client/store/actions'

export default async (_id: string): Promise<any> => {
  //
  const { dispatch } = getStore()

  const res = await Promise.all([
    axios.get(ApiUrlPath.ReadUser, {
      params: {
        _id,
      },
    }),
    getDelayReqPromise(),
  ])

  dispatch(storeProfileUser((res[0] as AxiosResponse).data))

  return res[0]
}
