import { AxiosResponse } from 'axios'

import { ApiUrlPath, HttpMethod, X_AUTH_TOKEN, Filter } from 'atw-shared/utils'
import { RegisterFormValues, FormName } from 'client/utils'
import { getStore } from 'client/store'
import { useApiDataMapper } from 'client/hooks'
import { api } from 'client/http'

import {
  storeUser,
  setCurrentAccountStatus,
  storeAuthToken,
  storeFormState,
} from 'client/store/actions'

export default async (formValues: RegisterFormValues): Promise<unknown> => {
  const { dispatch, getState } = getStore()
  const { getAccountStatus } = useApiDataMapper()

  const {
    environment: { API_PATH },
  } = getState()

  const res = await api[HttpMethod.Post](API_PATH + ApiUrlPath.User, formValues)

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
