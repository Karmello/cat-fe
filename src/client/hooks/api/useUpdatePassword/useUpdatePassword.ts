import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { UpdatePasswordFormValues } from 'client/utils'

export default () => {
  const { environment } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.UserPassword

  const updatePassword = async (formValues: UpdatePasswordFormValues): Promise<IUser> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 200))

    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify(formValues),
    })

    const body = (await res.json()) as IUser

    if (res.ok) {
      return body
    } else {
      return Promise.reject(body)
    }
  }

  return useMutation(updatePassword)
}
