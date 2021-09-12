import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { FormName, TBrowseQuestionsFormValues } from 'utils/index'
import { getQuestionsReqParams, scrollToQuestionListSection } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { storeQuestionsData, storeFormState, resetQuestionsData } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default (values: TBrowseQuestionsFormValues, activePage: number): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, form, remoteData } = getState()

  const params = getQuestionsReqParams(
    values,
    activePage,
    form[FormName.BrowseQuestionsForm].userFilter,
    remoteData
  )

  return new Promise(async (resolve, reject) => {
    await api.get(environment.API_PATH + ApiUrlPath.Questions, { params }).then(
      (res: AxiosResponse) => {
        //
        dispatch(resetQuestionsData())
        // storing data
        dispatch(storeQuestionsData(res.data))
        dispatch(storeFormState(FormName.BrowseQuestionsForm, values))

        if (res.data.count > 0) scrollToQuestionListSection()
        resolve(res)
      },
      err => {
        dispatch(storeFormState(FormName.BrowseQuestionsForm, values))
        dispatch(resetQuestionsData())
        reject(err)
      }
    )
  })
}
