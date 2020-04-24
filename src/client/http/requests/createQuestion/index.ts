import { AxiosResponse } from 'axios'
import axios from 'client/http'
import { getStore } from 'client/store'
import { storeQuestion } from 'client/store/actions'
import { T_QuestionModel, ApiUrlPath, MIN_LOAD_TIME } from 'utils/index'

export default async (body: T_QuestionModel): Promise<any> => {
  //
  const { dispatch } = getStore()

  const res = await Promise.all([
    axios.post(ApiUrlPath.CreateQuestion, body),
    new Promise(resolve => setTimeout(resolve, MIN_LOAD_TIME)),
  ])

  dispatch(storeQuestion((res[0] as AxiosResponse).data))
  return res[0]
}
