import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, Filter, SortBy } from 'atw-shared/utils'
import { FormName, PageKey } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

// import { useContext } from 'client/pages/BrowseQuestionsPage/context'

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

const getParams = (): GetQuestionsParams => {
  const { app, form, api } = getStore().getState()
  const { userFilter, filter, sortBy, keywords, keywordsMode } =
    form[FormName.BrowseQuestionsForm]

  // const { activePage } = useContext()

  const params = {} as GetQuestionsParams

  // params.pageNo = activePage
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

  const url = String(context.queryKey[0])
  const token = getItem(X_AUTH_TOKEN)

  const res = await fetch(url + '?' + new URLSearchParams(getParams()), {
    headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
  })

  await new Promise(resolve => setTimeout(resolve, 500))

  const body = (await res.json()) as GetQuestionsData

  if (res.ok) {
    return body
  } else {
    return Promise.reject(body)
  }
}

export default () => {
  const { API_PATH } = getStore().getState().environment
  const key = API_PATH + ApiUrlPath.Questions

  return useQuery<GetQuestionsData>([key], getQuestions, {
    enabled: false,
    // keepPreviousData: true,
  })
}
