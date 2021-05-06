import { AxiosResponse } from 'axios'

import { ApiUrlPath, X_AUTH_TOKEN } from 'shared/utils/index'
import { TAuthenticationFormValues } from 'utils/index'
import { getStore } from 'client/store'
import { storeUser, storeAuthToken } from 'client/store/actions'
import { api } from 'client/http/index'

export default async (formValues?: TAuthenticationFormValues): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  const res = await api.post(API_PATH + ApiUrlPath.AuthenticateUser, formValues)

  console.log(ApiUrlPath, X_AUTH_TOKEN)

  dispatch(storeUser((res as AxiosResponse).data))
  dispatch(storeAuthToken((res as AxiosResponse).headers[X_AUTH_TOKEN]))

  return res
}
