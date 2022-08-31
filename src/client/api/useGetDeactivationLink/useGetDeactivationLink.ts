import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useSnackBar } from 'client/hooks'
import { getAbortController } from 'client/helpers/http'

export default () => {
  const { displaySomethingWentWrongError } = useSnackBar()
  const { API_PATH } = getStore().getState().environment

  const url = API_PATH + ApiUrlPath.UserDeactivationLink

  const getDeactivationLink = async (): Promise<unknown> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 500))

    const abortController = getAbortController(25)

    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      signal: abortController.signal,
    })

    abortController.clear()

    if (res.ok) {
      return Promise.resolve('OK')
    } else if ([400, 404].includes(res.status)) {
      displaySomethingWentWrongError()
      return Promise.reject()
    } else {
      return Promise.reject()
    }
  }

  return useQuery([url], getDeactivationLink, {
    enabled: false,
  })
}
