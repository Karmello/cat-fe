import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { PageKey, PageError } from 'utils/index'
import { getDelayReqPromise, getPageByKey } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { storeQuestionsData, resetQuestionsData, setError } from 'client/store/actions/index'
import { api } from 'client/http/index'
import { getHistory } from 'client/render/index'

export default async (_id: string): Promise<any> => {
  //
  const { push } = getHistory()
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
    .then(res => {
      dispatch(storeQuestionsData((res[0] as AxiosResponse).data))
    })
    .catch(() => {
      dispatch(resetQuestionsData())
      dispatch(setError(PageError.NoSuchQuestionError))
      push(getPageByKey(PageKey.ErrorPage).path)
    })
}
