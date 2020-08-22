import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { TCreateQuestionFormValues } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeFreshQuestionData } from 'client/store/actions'
import { api } from 'client/http/index'

export default async (formValues: TCreateQuestionFormValues): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_URL } = getState().environment

  const res = await Promise.all([
    api.post(API_URL + ApiUrlPath.CreateQuestion, formValues),
    getDelayReqPromise(),
  ])

  dispatch(storeFreshQuestionData((res[0] as AxiosResponse).data))

  return res[0]
}
