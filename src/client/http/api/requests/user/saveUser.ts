import { AxiosResponse } from 'axios'

import { ApiUrlPath, HttpMethod } from 'shared/utils/index'
import { TSaveUserFormValues } from 'utils/index'
import { getStore } from 'client/store'
import { storeUser, setCurrentAccountStatus } from 'client/store/actions'
import { getAccountStatus } from 'client/helpers/index'
import { api } from 'client/http/index'

export default async (formValues: TSaveUserFormValues, isUserNew: boolean): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  const res = await api[isUserNew ? HttpMethod.Post : HttpMethod.Put](
    `${API_PATH}${isUserNew ? ApiUrlPath.RegisterUser : ApiUrlPath.UpdateUser}`,
    formValues
  )

  if (res.statusText === 'OK') {
    dispatch(storeUser((res as AxiosResponse).data))

    const accountStatus = getAccountStatus(res.data)
    dispatch(setCurrentAccountStatus(accountStatus))
  }

  return res
}
