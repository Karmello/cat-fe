import { AxiosResponse } from 'axios'

import { ApiUrlPath, X_AUTH_TOKEN, Filter, SortBy } from 'shared/utils/index'
import { TAuthenticationFormValues, FormName } from 'utils/index'
import { getStore } from 'client/store'
import { getAccountStatus } from 'client/helpers/index'
import { api } from 'client/http/index'

import {
  storeUser,
  storeAuthToken,
  setCurrentAccountStatus,
  storeFormState,
} from 'client/store/actions'

export default async (formValues?: TAuthenticationFormValues): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, form } = getState()

  const res = await api.post(environment.API_PATH + ApiUrlPath.UserAuthenticate, formValues)

  if (res.statusText === 'OK') {
    //
    dispatch(storeUser((res as AxiosResponse).data))
    dispatch(storeAuthToken((res as AxiosResponse).headers[X_AUTH_TOKEN]))

    const accountStatus = getAccountStatus(res.data)
    dispatch(setCurrentAccountStatus(accountStatus))

    const browseQuestionsForm = form[FormName.BrowseQuestionsForm]

    dispatch(
      storeFormState(FormName.BrowseQuestionsForm, {
        ...browseQuestionsForm,
        filter: Filter.NotAnswered,
      })
    )
  }

  return res
}
