import { useQuery } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, Filter } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { ModalName } from 'client/utils'

type GetQuestionsData = {
  count: number
  data: IQuestion[]
}

export default () => {
  const { pathname } = useLocation()
  const { environment, modal } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.Questions

  const getTopQuestions = async (): Promise<GetQuestionsData> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 500))

    const res = await fetch(
      url +
        '?' +
        new URLSearchParams({
          filter: Filter.Top,
        }),
      {
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      }
    )

    const body = (await res.json()) as GetQuestionsData

    if (res.ok) {
      return body
    } else {
      return Promise.reject(body)
    }
  }

  return useQuery<GetQuestionsData>([url, Filter.Top], getTopQuestions, {
    enabled: pathname === '/home' && !modal[ModalName.QuestionModal].open,
    refetchInterval: 1000 * 60 * 10,
  })
}
