import { useQuery } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IUser } from 'atw-shared/utils'
import { FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { storeAuthToken } from 'client/store/actions'

export default ({ onSuccess, onError }) => {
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

  return useQuery<IUser>([url], registerUser, {
    enabled: false,
    onSuccess,
    onError,
  })
}
