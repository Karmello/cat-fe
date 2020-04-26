import axios from 'client/http'
import { ApiUrlPath, MIN_LOAD_TIME } from 'utils/index'

export default async (pageNo?: number): Promise<any> => {
  //
  const res = await Promise.all([
    axios.get(ApiUrlPath.ReadQuestions, {
      params: {
        pageNo,
      },
    }),
    new Promise(resolve => setTimeout(resolve, MIN_LOAD_TIME)),
  ])

  return res[0]
}
