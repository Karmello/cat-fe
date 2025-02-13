import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, AppMsg } from 'cat-shared/utils'
import { fetch, getAbortController, getLocalAuthUser } from 'client/services'

export type TGetRandomQuestionIdsData = {
  count: {
    total: number
    notAnsweredTotal: number
  }
  data: string[]
}

type TError = {
  msg: AppMsg
}

type Args = {
  getCategory?: () => string
  onSuccess?: (data: TGetRandomQuestionIdsData) => void
  onError?: (err: TError) => void
}

export default (args: Args) => {
  const getRandomQuestionsIds = async () => {
    const token = getLocalAuthUser().token

    const abortController = getAbortController(25)

    let url = ApiUrlPath.GetRandomQuestions as string
    const category = args.getCategory?.()
    if (category && category !== 'any') {
      url += `?category=${category}`
    }

    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      signal: abortController.signal,
    })

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as TGetRandomQuestionIdsData
      return Promise.resolve(body)
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useQuery<TGetRandomQuestionIdsData, TError>(
    [ApiUrlPath.GetRandomQuestions],
    getRandomQuestionsIds,
    {
      enabled: false,
      cacheTime: 0,
      onSuccess: args.onSuccess,
      onError: args.onError,
    }
  )
}
