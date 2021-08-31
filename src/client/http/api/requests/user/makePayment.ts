import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { AccountStatus } from 'utils/index'
import { getStore } from 'client/store/index'
import { storeUser, setCurrentAccountStatus } from 'client/store/actions'
import { api } from 'client/http/index'

export default async (data: string): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment } = getState()

  const res = await api.post(environment.API_PATH + ApiUrlPath.UserPayment, data)

  dispatch(storeUser((res as AxiosResponse).data))
  dispatch(setCurrentAccountStatus(AccountStatus.PAID))

  return res
}
