import { AxiosResponse } from 'axios'

import { ApiUrlPath, HttpMethod, X_AUTH_TOKEN, Filter } from 'shared/utils/index'
import { TSaveUserFormValues, FormName } from 'utils/index'
import { getStore } from 'client/store'
import { getAccountStatus } from 'client/helpers/index'
import { api } from 'client/http/index'

import {
  storeUser,
  setCurrentAccountStatus,
  storeAuthToken,
  storeFormState,
} from 'client/store/actions/index'

export default async (formValues: TSaveUserFormValues, isUserNew: boolean): Promise<any> => {
  //
  const { dispatch, getState } = getStore()

  const {
    environment: { API_PATH },
    form,
  } = getState()

  const res = await api[isUserNew ? HttpMethod.Post : HttpMethod.Put](
    API_PATH + ApiUrlPath.User,
    formValues
  )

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

  return res
}
