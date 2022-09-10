import { useQuery } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, Filter, AppMsg } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { getAbortController, fetch } from 'client/helpers'

type TData = {
  count: number
  data: IQuestion[]
}

type TError = {
  msg: AppMsg
}

type Args = {
  params: {
    filter: Filter
    userFilter: {
      id: string
      username: string
    }
    search: string
    pageNo: number
  }
  onSuccess?: (data: TData) => void
  onError?: (err: TError) => void
}

type ReqParams = {
  pageNo: string
  userId: string
  filter: Filter
  search: string
}

export default (args: Args) => {
  const { environment, modal } = getStore().getState()
  const { pathname } = useLocation()

  const url = environment.API_PATH + ApiUrlPath.Questions

  const getParams = (): ReqParams => {
    const { api } = getStore().getState()
    const { filter, userFilter, search, pageNo } = args.params

    const params = {} as ReqParams
    params.pageNo = String(pageNo)
    params.filter = filter

    if (search) {
      params.search = search
    }

    if (userFilter) {
      params.userId = userFilter.id
    } else if (filter === Filter.Created) {
      params.userId = api.user._id.toString()
    }

    return params
  }

  const getQuestions = async () => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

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

  return useQuery<TData, TError>([url, args.params], getQuestions, {
    enabled: pathname === '/browse' && !modal[ModalName.QuestionModal].open,
    keepPreviousData: true,
    cacheTime: 0,
    onSuccess: args.onSuccess,
    onError: args.onError,
  })
}
