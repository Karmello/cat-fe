import { AxiosResponse } from 'axios'

import axios from 'client/http'
import { TNewQuestionFormValues, ApiUrlPath } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeFreshQuestionData } from 'client/store/actions'

export default async (formValues: TNewQuestionFormValues): Promise<any> => {
  //
  const { dispatch } = getStore()

  const res = await Promise.all([
    axios.post(ApiUrlPath.CreateQuestion, formValues),
    getDelayReqPromise(),
  ])

  dispatch(storeFreshQuestionData((res[0] as AxiosResponse).data))

  return res[0]
}
