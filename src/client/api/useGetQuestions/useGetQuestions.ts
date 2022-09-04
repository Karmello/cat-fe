import { useQuery } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'

import {
  ApiUrlPath,
  X_AUTH_TOKEN,
  IQuestion,
  Filter,
  SortBy,
  AppMsg,
} from 'atw-shared/utils'

import { ModalName, FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useBrowseQuestionsContext } from 'client/hooks'
import { getAbortController } from 'client/helpers'

type TData = {
  count: number
  data: IQuestion[]
}

type TError = {
  msg: AppMsg
}

type ReqParams = {
  pageNo: string
  userId: string
  filter: Filter
  sortBy: SortBy
  keywords: string
  keywordsMode: string
}

type Args = {
  onError: (err: TError) => void
}

export default (args?: Args) => {
  const { environment, form, modal } = getStore().getState()
  const { activePage } = useBrowseQuestionsContext()
  const { pathname } = useLocation()

  const url = environment.API_PATH + ApiUrlPath.Questions
  const formValues = form[FormName.BrowseQuestionsForm]

  const getParams = (): ReqParams => {
    const { api } = getStore().getState()
    const { userFilter, filter, sortBy, keywords, keywordsMode } = formValues

    const params = {} as ReqParams
    params.pageNo = String(activePage)
    params.filter = filter
    if (sortBy && filter === Filter.Created) params.sortBy = sortBy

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

  const getQuestions = async () => {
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
      const body = (await res.json()) as TData
      return Promise.resolve(body)
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useQuery<TData, TError>([url, formValues, activePage], getQuestions, {
    enabled: pathname === '/browse' && !modal[ModalName.QuestionModal].open,
    keepPreviousData: true,
    cacheTime: 0,
    onError: args?.onError,
  })
}
