import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { TCreateQuestionFormValues } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeNewQuestionData } from 'client/store/actions'
import { api } from 'client/http/index'

export default async (formValues: TCreateQuestionFormValues): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  const res = await Promise.all([
    api.post(API_PATH + ApiUrlPath.CreateQuestion, formValues),
    getDelayReqPromise(),
  ])

  dispatch(storeNewQuestionData((res[0] as AxiosResponse).data))

  return res[0]
}
