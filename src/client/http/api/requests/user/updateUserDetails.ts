import { AxiosResponse } from 'axios'

import { ApiUrlPath, HttpMethod, X_AUTH_TOKEN } from 'atw-shared/utils'
import { UpdateUserDetailsFormValues } from 'client/utils'
import { getStore } from 'client/store'
import { useApiDataMapper } from 'client/hooks'
import { api } from 'client/http'
import { storeUser, setCurrentAccountStatus, storeAuthToken } from 'client/store/actions'

export default async (formValues: UpdateUserDetailsFormValues): Promise<unknown> => {
  const { dispatch, getState } = getStore()
  const { getAccountStatus } = useApiDataMapper()

  const {
    environment: { API_PATH },
  } = getState()

  const res = await api[HttpMethod.Put](API_PATH + ApiUrlPath.User, formValues)

  dispatch(storeUser((res as AxiosResponse).data))
  dispatch(storeAuthToken((res as AxiosResponse).headers[X_AUTH_TOKEN]))

  const accountStatus = getAccountStatus(res.data)
  dispatch(setCurrentAccountStatus(accountStatus))

  return res
}
