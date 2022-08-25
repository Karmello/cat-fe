import { useQuery, QueryFunctionContext } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { ModalName } from 'client/utils'

type GetQuestionData = {
  count: number
  data: IQuestion[]
}

const getQuestion = async (context: QueryFunctionContext): Promise<GetQuestionData> => {
  const { getItem } = useLocalStorage()
  const token = getItem(X_AUTH_TOKEN)

  const [url, _id] = context.queryKey

  await new Promise(resolve => setTimeout(resolve, 200))

  const res = await fetch(
    url +
      '?' +
      new URLSearchParams({
        _id: String(_id),
      }),
    {
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
    }
  )

  const body = (await res.json()) as GetQuestionData

  if (res.ok) {
    return body
  } else {
    return Promise.reject(body)
  }
}

export default () => {
  const { environment, modal } = getStore().getState()
  const key = environment.API_PATH + ApiUrlPath.Question

  const { search } = useLocation()
  const { questionId } = modal[ModalName.QuestionModal]
  const { _id } = qs.parse(search.substring(1))

  return useQuery<GetQuestionData>([key, questionId || _id], getQuestion, {
    enabled: false,
    cacheTime: 0,
  })
}
