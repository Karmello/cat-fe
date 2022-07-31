import { AxiosResponse } from 'axios'

import { ApiUrlPath, AccountStatus } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { storeUser, setCurrentAccountStatus } from 'client/store/actions'
import { api } from 'client/http'

export default async (data: string): Promise<unknown> => {
  //
  const { dispatch, getState } = getStore()
  const { environment } = getState()

  const res = await api.post(environment.API_PATH + ApiUrlPath.UserPayment, data)

  dispatch(storeUser((res as AxiosResponse).data))
  dispatch(setCurrentAccountStatus(AccountStatus.PAID))

  return res
}
