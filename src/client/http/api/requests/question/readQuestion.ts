import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'
import { storeQuestionData, resetQuestionsData } from 'client/store/actions/index'

export default async (_id: string): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment } = getState()

  await api
    .get(environment.API_PATH + ApiUrlPath.Question, {
      params: {
        _id,
      },
    })
    .then((res: AxiosResponse) => {
      dispatch(storeQuestionData(res.data.data[0]))
    })
    .catch(() => {
      dispatch(resetQuestionsData())
    })
}
