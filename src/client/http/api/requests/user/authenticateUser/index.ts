import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { TAuthenticationFormValues } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeUser } from 'client/store/actions'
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

  return res[0]
}
