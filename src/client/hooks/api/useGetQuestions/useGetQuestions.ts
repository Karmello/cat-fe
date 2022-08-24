import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, Filter, SortBy } from 'atw-shared/utils'
import { BrowseQuestionsFormValues, FormName, PageKey } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useBrowseQuestionsContext } from 'client/hooks'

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

export default () => {
  const { app, environment, form } = getStore().getState()
  const key = environment.API_PATH + ApiUrlPath.Questions
  const { activePage } = useBrowseQuestionsContext()

  return useQuery<GetQuestionsData>(
    [key, form[FormName.BrowseQuestionsForm], activePage],
    getQuestions,
    {
      enabled: app.currentPageKey === PageKey.BrowseQuestionsPage,
      keepPreviousData: true,
      cacheTime: 0,
    }
  )
}
