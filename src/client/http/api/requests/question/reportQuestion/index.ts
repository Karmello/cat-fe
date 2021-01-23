import { ApiUrlPath, ReportReason } from 'shared/utils/index'
import { getDelayReqPromise } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'

export default async (_id: string, reason: ReportReason): Promise<any> => {
  //
  const { getState } = getStore()
  const { environment } = getState()

  const res = await Promise.all([
    api.put(environment.API_PATH + ApiUrlPath.ReportQuestion, undefined, {
      params: { _id, reason },
    }),
    getDelayReqPromise(),
  ])

  return res[0]
}
