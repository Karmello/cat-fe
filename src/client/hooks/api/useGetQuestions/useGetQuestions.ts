import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, Filter, SortBy } from 'atw-shared/utils'
import { BrowseQuestionsFormValues } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

type GetQuestionsData = {
  count: number
  data: IQuestion[]
}

type GetQuestionsParams = {
  pageNo: string
  userId: string
  filter: Filter
  sortBy: SortBy
  keywords: string
  keywordsMode: string
}

const getParams = (
  formValues: BrowseQuestionsFormValues,
  pageNo: string
): GetQuestionsParams => {
  const { api } = getStore().getState()
  const { userFilter, filter, sortBy, keywords, keywordsMode } = formValues

  const params = {} as GetQuestionsParams

  params.pageNo = pageNo
  params.filter = filter

  if (sortBy) params.sortBy = sortBy

  if (keywords) {
    params.keywords = keywords
    params.keywordsMode = keywordsMode
  }

  if (userFilter) {
    params.userId = userFilter._id
  } else if (filter === Filter.Created) {
    params.userId = api.user._id.toString()
  }

  return params
}

const getQuestions = async (context: QueryFunctionContext): Promise<GetQuestionsData> => {
  const { getItem } = useLocalStorage()

  const token = getItem(X_AUTH_TOKEN)

  const [url, formValues, pageNo] = context.queryKey

  await new Promise(resolve => setTimeout(resolve, 200))

  const res = await fetch(
    url + '?' + new URLSearchParams(getParams(formValues, String(pageNo))),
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

export default (formValues: BrowseQuestionsFormValues, pageNo: number) => {
  const { API_PATH } = getStore().getState().environment
  const key = API_PATH + ApiUrlPath.Questions

  return useQuery<GetQuestionsData>([key, formValues, pageNo], getQuestions, {
    keepPreviousData: true,
    cacheTime: 0,
  })
}
