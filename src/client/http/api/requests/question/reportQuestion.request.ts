import { AxiosResponse } from 'axios'

import { ApiUrlPath, ReportReason } from 'shared/utils/index'
import { storeUpdatedQuestion } from 'client/store/actions/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'

export default (_id: string, reason: ReportReason): Promise<any> =>
  new Promise(async (resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { environment } = getState()

    await api
      .put(environment.API_PATH + ApiUrlPath.ReportQuestion, undefined, {
        params: { _id, reason },
      })
      .then(
        res => {
          // storing updated data
          dispatch(storeUpdatedQuestion((res as AxiosResponse).data))
          resolve(res)
        },
        err => reject(err)
      )
  })
