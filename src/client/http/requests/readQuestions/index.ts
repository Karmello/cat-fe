import axios from 'client/http'
import { ApiUrlPath } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers'

export default async (pageNo?: number): Promise<any> => {
  //
  const res = await Promise.all([
    axios.get(ApiUrlPath.ReadQuestions, {
      params: {
        pageNo,
      },
    }),
    getDelayReqPromise(),
  ])

  return res[0]
}
