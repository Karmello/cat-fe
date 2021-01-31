import { AxiosResponse } from 'axios'

import { ApiUrlPath, HttpMethod } from 'shared/utils/index'
import { TSaveUserFormValues } from 'utils/index'
import { getStore } from 'client/store'
import { storeUser } from 'client/store/actions'
import { api } from 'client/http/index'

export default async (formValues: TSaveUserFormValues, isUserNew: boolean): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  const res = await api[isUserNew ? HttpMethod.Post : HttpMethod.Put](
    `${API_PATH}${isUserNew ? ApiUrlPath.RegisterUser : ApiUrlPath.UpdateUser}`,
    formValues
  )

  dispatch(storeUser((res as AxiosResponse).data))

  return res
}
