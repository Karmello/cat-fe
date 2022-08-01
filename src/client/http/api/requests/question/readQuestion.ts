import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'atw-shared/utils'
import { geStore } from 'client/store'
import { api } from 'client/http'
import { storeQuestionData, resetQuestionsData } from 'client/store/actions'

export default async (_id: string) => {
  const { dispatch, getState } = geStore()
  const { environment } = getState()

  dispatch(storeQuestionData(null))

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
