import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { getDelayReqPromise } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { storeQuestionsData, resetQuestionsData } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default async (_id: string): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  await Promise.all([
    api.get(API_PATH + ApiUrlPath.GetQuestion, {
      params: {
        _id,
      },
    }),
    getDelayReqPromise(),
  ])
    .then(res => dispatch(storeQuestionsData((res[0] as AxiosResponse).data)))
    .catch(() => dispatch(resetQuestionsData()))
}
