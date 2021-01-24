import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { FormName, TBrowseQuestionsFormValues } from 'utils/index'
import { getQuestionsReqParams } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { storeQuestionsData, storeFormState } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default (values: TBrowseQuestionsFormValues, activePage: number): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, form, remoteData } = getState()

  const params = getQuestionsReqParams(
    values,
    activePage,
    Boolean(form[FormName.BrowseQuestionsForm].userFilter),
    remoteData
  )

  return new Promise(async (resolve, reject) => {
    await api.get(environment.API_PATH + ApiUrlPath.GetQuestions, { params }).then(
      res => {
        // storing data
        dispatch(storeQuestionsData((res as AxiosResponse).data))
        dispatch(storeFormState(FormName.BrowseQuestionsForm, values))

        if (res.data.count > 0) {
          document.getElementById('questionListSection').scrollIntoView()
        }

        resolve(res)
      },
      err => {
        dispatch(storeFormState(FormName.BrowseQuestionsForm, values))
        reject(err)
      }
    )
  })
}
