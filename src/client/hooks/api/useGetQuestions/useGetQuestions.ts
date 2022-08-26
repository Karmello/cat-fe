import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, Filter, SortBy } from 'atw-shared/utils'
import { ModalName, FormName, PageKey } from 'client/utils'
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

export default () => {
  const { app, environment, form, modal } = getStore().getState()
  const { activePage } = useBrowseQuestionsContext()

  const url = environment.API_PATH + ApiUrlPath.Questions
  const formValues = form[FormName.BrowseQuestionsForm]

  const getParams = (): GetQuestionsParams => {
    const { api } = getStore().getState()
    const { userFilter, filter, sortBy, keywords, keywordsMode } = formValues

    const params = {} as GetQuestionsParams
    params.pageNo = String(activePage)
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

  const getQuestions = async (): Promise<GetQuestionsData> => {
    const { getItem } = useLocalStorage()

    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 200))

    const res = await fetch(url + '?' + new URLSearchParams(getParams()), {
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
    })

    const body = (await res.json()) as GetQuestionsData

    if (res.ok) {
      return body
    } else {
      return Promise.reject(body)
    }
  }

  return useQuery<GetQuestionsData>([url, formValues, activePage], getQuestions, {
    enabled:
      app.currentPageKey === PageKey.BrowseQuestionsPage &&
      !modal[ModalName.QuestionModal].open,
    keepPreviousData: true,
    cacheTime: 0,
  })
}
