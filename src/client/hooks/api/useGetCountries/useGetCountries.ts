import { useQuery, QueryFunctionContext } from '@tanstack/react-query'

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
    ...body.map(({ value, label }) => ({
      key: value,
      value,
      flag: value.toLowerCase(),
      text: label,
    })),
  ]
}

const getCountries = async (
  context: QueryFunctionContext
): Promise<TransformedCountriesData> => {
  const url = String(context.queryKey[0])

  const res = await fetch(url)
  const body = (await res.json()) as GetCountriesData

  if (!res.ok) {
    return Promise.reject(body)
  }

  await new Promise(resolve => setTimeout(resolve, 1000))
  return transformData(body)
}

export default () => {
  const { API_PATH } = getStore().getState().environment
  const key = API_PATH + ApiUrlPath.Countries

  return useQuery<TransformedCountriesData>([key], getCountries, {
    staleTime: 1000 * 60 * 60 * 24 * 30,
  })
}
