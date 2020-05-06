import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import axios from 'client/http'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeQuestionsData } from 'client/store/actions'

export default async (pageNo: number): Promise<any> => {
  //
  const { dispatch } = getStore()

  const res = await Promise.all([
    axios.get(ApiUrlPath.ReadOwnAnsweredQuestions, {
      params: {
        pageNo,
      },
    }),
    getDelayReqPromise(),
  ])

  dispatch(storeQuestionsData((res[0] as AxiosResponse).data))

  return res[0]
}
