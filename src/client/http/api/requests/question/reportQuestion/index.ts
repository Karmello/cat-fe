import { AxiosResponse } from 'axios'

import { ApiUrlPath, ReportReason } from 'shared/utils/index'
import { getDelayReqPromise } from 'client/helpers/index'
import { storeUpdatedQuestion } from 'client/store/actions/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'

export default (_id: string, reason: ReportReason): Promise<any> =>
  new Promise(async (resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { environment } = getState()

    await Promise.all([
      api.put(environment.API_PATH + ApiUrlPath.ReportQuestion, undefined, {
        params: { _id, reason },
      }),
      getDelayReqPromise(),
    ]).then(
      res => {
        // storing updated data
        dispatch(storeUpdatedQuestion((res[0] as AxiosResponse).data))
        resolve(res[0])
      },
      err => reject(err)
    )
  })
