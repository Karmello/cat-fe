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
  const { environment } = getState()

  await api
    .get(environment.API_PATH + ApiUrlPath.ReadQuestion, {
      params: {
        _id,
      },
    })
    .then(res => {
      if (update) {
        dispatch(storeUpdatedQuestion(res.data.data[0]))
      } else {
        dispatch(storeQuestionsData((res as AxiosResponse).data))
      }
    })
    .catch(() => dispatch(resetQuestionsData()))
}
