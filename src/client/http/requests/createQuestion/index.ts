import axios from 'client/http'
import { TNewQuestionFormValues, ApiUrlPath } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers'

export default async (formValues: TNewQuestionFormValues): Promise<any> => {
  //
  const res = await Promise.all([
    axios.post(ApiUrlPath.CreateQuestion, formValues),
    getDelayReqPromise(),
  ])

  return res[0]
}
