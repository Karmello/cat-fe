import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, Filter, AppMsg } from 'atw-shared/utils'
import { State } from 'client/utils'
import { useLocalStorage, useAppRequest, useSnackBar } from 'client/hooks'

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
    categories: string[]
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
  categories: string
  search: string
}

export default (args: Args) => {
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { pathname } = useLocation()
  const { getLocalAuthUser } = useLocalStorage()
  const { API_PATH } = useSelector((state: State) => state.environment)

  const isQuestionModalOpen = useSelector(
    (state: State) => state.modal.QUESTION_MODAL.open
  )

  const url = API_PATH + ApiUrlPath.Questions

  const getParams = (): ReqParams => {
    const { filter, userFilter, categories, search, pageNo } = args.params
    const params = {} as ReqParams
    params.pageNo = String(pageNo)
    params.filter = filter
    if (categories) params.categories = categories.join('_')
    if (search) params.search = search
    if (userFilter) params.userId = userFilter.id
    return params
  }

  const getQuestions = async () => {
    const token = getLocalAuthUser().token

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
    enabled: pathname === '/browse' && !isQuestionModalOpen,
    keepPreviousData: true,
    cacheTime: 0,
    onSuccess: args.onSuccess,
    onError: args.onError,
  })
}
