import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'

import { ApiUrlPath, AppMsg, IQuestionCategory } from 'atw-shared/utils'
import { useAppRequest, useSnackBar } from 'client/hooks'
import { State } from 'client/utils'

type TBody = { categories: IQuestionCategory[] }

type TDataLang = {
  key: string
  value: string
  text: string
}[]

type TData = {
  en: TDataLang
  pl: TDataLang
}

type TError = {
  msg: AppMsg
}

type Args = {
  onError?: (err: TError) => void
}

const sort = function (a: { text: string }, b: { text: string }) {
  if (a.text < b.text) {
    return -1
  }
  if (a.text > b.text) {
    return 1
  }
  return 0
}

const transformData = (body: TBody): TData => {
  return {
    en: body.categories
      .map(({ _id, name: { en } }) => ({
        key: _id,
        value: _id,
        text: en,
      }))
      .sort(sort),
    pl: body.categories
      .map(({ _id, name: { pl } }) => ({
        key: _id,
        value: _id,
        text: pl,
      }))
      .sort(sort),
  }
}

export default ({ onError }: Args) => {
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { API_PATH } = useSelector((state: State) => state.environment)

  const url = API_PATH + ApiUrlPath.QuestionCategories

  const getQuestionCategories = async () => {
    const abortController = getAbortController(25)
    const res = await fetch(url, { signal: abortController.signal })
    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as TBody
      return Promise.resolve(transformData(body))
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useQuery<TData, TError>([url], getQuestionCategories, {
    staleTime: 1000 * 60 * 60 * 24 * 30,
    onError,
  })
}
