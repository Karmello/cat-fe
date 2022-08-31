import { useQuery } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, Filter, SortBy } from 'atw-shared/utils'
import { ModalName, FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useBrowseQuestionsContext, useSnackBar } from 'client/hooks'
import { getAbortController } from 'client/helpers'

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
  const { environment, form, modal } = getStore().getState()
  const { activePage } = useBrowseQuestionsContext()
  const { pathname } = useLocation()
  const { displaySomethingWentWrongError } = useSnackBar()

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
    const abortController = getAbortController(25)

    const res = await fetch(url + '?' + new URLSearchParams(getParams()), {
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      signal: abortController.signal,
    })

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as GetQuestionsData
      return body
    } else {
      displaySomethingWentWrongError()
      return Promise.reject()
    }
  }

  return useQuery<GetQuestionsData>([url, formValues, activePage], getQuestions, {
    enabled: pathname === '/browse' && !modal[ModalName.QuestionModal].open,
    keepPreviousData: true,
    cacheTime: 0,
  })
}
