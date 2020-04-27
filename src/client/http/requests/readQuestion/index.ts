import axios from 'client/http'
import { ApiUrlPath } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers'

export default async (_id: string): Promise<any> => {
  //
  const res = await Promise.all([
    axios.get(ApiUrlPath.ReadQuestion, {
      params: {
        _id,
      },
    }),
    getDelayReqPromise(),
  ])

  return res[0]
}
