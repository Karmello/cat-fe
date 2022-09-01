import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, ICountry } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { getAbortController } from 'client/helpers'

type GetCountriesData = ICountry[]

type TransformedCountriesData = {
  key: string
  value: string
  flag: string
  text: string
}[]

const transformData = (body: GetCountriesData): TransformedCountriesData => {
  return [
    ...body.map(({ _id, name }) => ({
      key: _id,
      value: _id,
      flag: _id.toLowerCase(),
      text: name,
    })),
  ]
}

export default () => {
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.Countries

  const getCountries = async (): Promise<TransformedCountriesData> => {
    await new Promise(resolve => setTimeout(resolve, 1000))

    const abortController = getAbortController(25)
    const res = await fetch(url, { signal: abortController.signal })

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as GetCountriesData
      return Promise.resolve(transformData(body))
    } else {
      return Promise.reject()
    }
  }

  return useQuery<TransformedCountriesData>([url], getCountries, {
    staleTime: 1000 * 60 * 60 * 24 * 30,
  })
}
