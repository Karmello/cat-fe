import { AxiosResponse } from 'axios'

import * as x from 'shared/utils/index'
import * as y from 'utils/index'
import { getStore } from 'client/store'
import { storeUser, storeAuthToken } from 'client/store/actions'
import { api } from 'client/http/index'

export default async (formValues?: y.TAuthenticationFormValues): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  const res = await api.post(API_PATH + x.ApiUrlPath.AuthenticateUser, formValues)

  console.log({
    x,
    y,
  })

  dispatch(storeUser((res as AxiosResponse).data))
  dispatch(storeAuthToken((res as AxiosResponse).headers[x.X_AUTH_TOKEN]))

  return res
}
