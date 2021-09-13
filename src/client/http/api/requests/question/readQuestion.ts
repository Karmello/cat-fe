import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'

import {
  storeQuestionsData,
  storeUpdatedQuestion,
  resetQuestionsData,
} from 'client/store/actions/index'

export default async (_id: string, update = false): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app } = getState()

  await api
    .get(environment.API_PATH + ApiUrlPath.Question, {
      params: {
        _id,
      },
    })
    .then((res: AxiosResponse) => {
      if (update) {
        dispatch(storeUpdatedQuestion(res.data.data[0], app.currentPageKey))
      } else {
        dispatch(storeQuestionsData(res.data, app.currentPageKey))
      }
    })
    .catch(() => dispatch(resetQuestionsData()))
}
