import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { getStore } from 'client/store/index'
import { storeQuestionsData, resetQuestionsData } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default async (_id: string): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  await api
    .get(API_PATH + ApiUrlPath.ReadQuestion, {
      params: {
        _id,
      },
    })
    .then(res => dispatch(storeQuestionsData((res as AxiosResponse).data)))
    .catch(() => dispatch(resetQuestionsData()))
}
