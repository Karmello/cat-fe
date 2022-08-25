import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, ICountry } from 'atw-shared/utils'
import { getStore } from 'client/store'

type GetCountriesData = ICountry[]

type TransformedCountriesData = {
  key: string
  value: string
  flag: string
  text: string
}[]

const transformData = (body: GetCountriesData): TransformedCountriesData => {
  return [
    { key: '', value: '', flag: '', text: '' },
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
    const res = await fetch(url)
    const body = (await res.json()) as GetCountriesData

    if (!res.ok) {
      return Promise.reject(body)
    }

    await new Promise(resolve => setTimeout(resolve, 1000))
    return transformData(body)
  }

  return useQuery<TransformedCountriesData>([url], getCountries, {
    staleTime: 1000 * 60 * 60 * 24 * 30,
  })
}
