import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, AppMsg, ICountry } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { getAbortController } from 'client/helpers'

type TBody = { countries: ICountry[] }

type TData = {
  key: string
  value: string
  flag: string
  text: string
}[]

type TError = {
  msg: AppMsg
}

type Args = {
  onError?: (err: TError) => void
}

const transformData = (body: TBody): TData => {
  return [
    ...body.countries.map(({ _id, name }) => ({
      key: _id,
      value: _id,
      flag: _id.toLowerCase(),
      text: name,
    })),
  ]
}

export default ({ onError }: Args) => {
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.Countries

  const getCountries = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000))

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

  return useQuery<TData, TError>([url], getCountries, {
    staleTime: 1000 * 60 * 60 * 24 * 30,
    onError,
  })
}
