import { AxiosResponse } from 'axios'

import { ApiUrlPath, AccountStatus } from 'shared/utils/index'
import { getStore } from 'client/store/index'
import { storeUser, setCurrentAccountStatus } from 'client/store/actions'
import { api } from 'client/http/index'

export default async (data: string): Promise<unknown> => {
  //
  const { dispatch, getState } = getStore()
  const { environment } = getState()

  const res = await api.post(environment.API_PATH + ApiUrlPath.UserPayment, data)

  dispatch(storeUser((res as AxiosResponse).data))
  dispatch(setCurrentAccountStatus(AccountStatus.PAID))

  return res
}
