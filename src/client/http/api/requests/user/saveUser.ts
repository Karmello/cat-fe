import { AxiosResponse } from 'axios'

import { ApiUrlPath, HttpMethod, X_AUTH_TOKEN, Filter } from 'atw-shared/utils'
import { SaveUserFormValues, FormName } from 'client/utils'
import { geStore } from 'client/store'
import { getAccountStatus } from 'client/helpers'
import { api } from 'client/http'

import {
  storeUser,
  setCurrentAccountStatus,
  storeAuthToken,
  storeFormState,
} from 'client/store/actions'

export default async (
  formValues: SaveUserFormValues,
  isUserNew: boolean
): Promise<unknown> => {
  //
  const { dispatch, getState } = geStore()

  const {
    environment: { API_PATH },
  } = getState()

  const res = await api[isUserNew ? HttpMethod.Post : HttpMethod.Put](
    API_PATH + ApiUrlPath.User,
    formValues
  )

  dispatch(storeUser((res as AxiosResponse).data))
  dispatch(storeAuthToken((res as AxiosResponse).headers[X_AUTH_TOKEN]))

  const accountStatus = getAccountStatus(res.data)
  dispatch(setCurrentAccountStatus(accountStatus))

  if (isUserNew) {
    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        filter: Filter.NotAnswered,
      })
    )
  }

  return res
}
