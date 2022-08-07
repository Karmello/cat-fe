import { AxiosResponse } from 'axios'

import { ApiUrlPath, X_AUTH_TOKEN, Filter } from 'atw-shared/utils'
import { AuthenticationFormValues, FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useApiDataMapper } from 'client/hooks'
import { api } from 'client/http'

import {
  storeUser,
  storeAuthToken,
  setCurrentAccountStatus,
  storeFormState,
} from 'client/store/actions'

export default async (formValues?: AuthenticationFormValues): Promise<unknown> => {
  const { dispatch, getState } = getStore()
  const { environment } = getState()
  const { getAccountStatus } = useApiDataMapper()

  const res = await api.post(
    environment.API_PATH + ApiUrlPath.UserAuthenticate,
    formValues
  )

  dispatch(storeUser((res as AxiosResponse).data))
  dispatch(storeAuthToken((res as AxiosResponse).headers[X_AUTH_TOKEN]))

  const accountStatus = getAccountStatus(res.data)
  dispatch(setCurrentAccountStatus(accountStatus))

  dispatch(
    storeFormState(FormName.BrowseQuestionsForm, {
      filter: Filter.NotAnswered,
    })
  )

  return res
}
