import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeQuestionsData } from 'client/store/actions'
import { api } from 'client/http/index'

type TReadQuestionsReqParams = {
  query: {
    userId: string
  }
  skip: number
  limit: number
  sort: {}
}

// offset = (Number(pageNo) - 1) * READ_QUESTIONS_MAX

export default async (params: TReadQuestionsReqParams): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_URL } = getState().environment

  const res = await Promise.all([
    api.get(API_URL + ApiUrlPath.ReadQuestions, {
      params,
    }),
    getDelayReqPromise(),
  ])

  dispatch(storeQuestionsData((res[0] as AxiosResponse).data))

  return res[0]
}
