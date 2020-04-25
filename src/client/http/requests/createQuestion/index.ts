import axios from 'client/http'
import { TCreateQuestionFormValues, ApiUrlPath, MIN_LOAD_TIME } from 'utils/index'

export default async (formValues: TCreateQuestionFormValues): Promise<any> => {
  //
  const res = await Promise.all([
    axios.post(ApiUrlPath.CreateQuestion, formValues),
    new Promise(resolve => setTimeout(resolve, MIN_LOAD_TIME)),
  ])

  return res[0]
}
