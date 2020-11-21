import { AxiosResponse } from 'axios'

import { ApiUrlPath, X_AUTH_TOKEN } from 'shared/utils/index'
import { TAuthenticationFormValues } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeUser, storeAuthToken } from 'client/store/actions'
import { api } from 'client/http/index'

export default async (formValues?: TAuthenticationFormValues): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_URL } = getState().environment

  const res = await Promise.all([
    api.post(API_URL + ApiUrlPath.AuthenticateUser, formValues),
    getDelayReqPromise(),
  ])

  dispatch(storeUser((res[0] as AxiosResponse).data))
  dispatch(storeAuthToken((res[0] as AxiosResponse).headers[X_AUTH_TOKEN]))

  return res[0]
}
