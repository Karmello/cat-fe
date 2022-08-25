import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { storeAuthToken } from 'client/store/actions'

type Args = {
  onSuccess: (data: IUser) => void
  onError: (err) => void
}

export default ({ onSuccess, onError }: Args) => {
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.User

  const registerUser = async (): Promise<IUser> => {
    const { dispatch, getState } = getStore()
    const { setItem } = useLocalStorage()

    const registerFormValues = getState().form[FormName.RegistrationForm]

    await new Promise(resolve => setTimeout(resolve, 500))

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registerFormValues),
    })

    const body = (await res.json()) as IUser

    if (res.ok) {
      const token = res.headers.get(X_AUTH_TOKEN)
      dispatch(storeAuthToken(token))
      setItem(X_AUTH_TOKEN, token)
      return body
    } else {
      return Promise.reject(body)
    }
  }

  return useMutation<IUser>(registerUser, {
    onSuccess,
    onError,
  })
}
