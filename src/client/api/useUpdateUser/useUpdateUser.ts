import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser, AppMsg } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { UpdateUserDetailsFormValues } from 'client/utils'
import { getAbortController } from 'client/helpers/http'

type UpdateUserData = {
  user: IUser
  msg: AppMsg
}

export default () => {
  const { environment } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.User

  const updateUser = async (
    formValues: UpdateUserDetailsFormValues
  ): Promise<UpdateUserData> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 200))

    const abortController = getAbortController(25)

    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify(formValues),
      signal: abortController.signal,
    })

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as UpdateUserData
      return Promise.resolve(body)
    } else if (res.status === 400) {
      const err = await res.json()
      return Promise.reject(err)
    } else {
      return Promise.reject()
    }
  }

  return useMutation(updateUser)
}
