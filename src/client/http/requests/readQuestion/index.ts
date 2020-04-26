import axios from 'client/http'
import { ApiUrlPath, MIN_LOAD_TIME } from 'utils/index'

export default async (_id: string): Promise<any> => {
  //
  const res = await Promise.all([
    axios.get(ApiUrlPath.ReadQuestion, {
      params: {
        _id,
      },
    }),
    new Promise(resolve => setTimeout(resolve, MIN_LOAD_TIME)),
  ])

  return res[0]
}
