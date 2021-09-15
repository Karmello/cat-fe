import { AxiosResponse } from 'axios'

import { ApiUrlPath, Filter } from 'shared/utils/index'
import { FormName, TBrowseQuestionsFormValues, TStore, PageKey } from 'utils/index'
import { getQuestionsReqParams, scrollToQuestionListSection } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'
import { storeQuestionsData, storeFormState, resetQuestionsData } from 'client/store/actions/index'

export default (values: TBrowseQuestionsFormValues, activePage: number = 1): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app, form, remoteData } = getState() as TStore

  const params = getQuestionsReqParams(
    values,
    activePage,
    form[FormName.BrowseQuestionsForm].userFilter,
    remoteData
  )

  return new Promise(async (resolve, reject) => {
    await api.get(environment.API_PATH + ApiUrlPath.Questions, { params }).then(
      (res: AxiosResponse) => {
        // storing data
        dispatch(resetQuestionsData())
        dispatch(storeQuestionsData(res.data, app.currentPageKey))

        if (app.currentPageKey === PageKey.BrowseQuestionsPage) {
          dispatch(storeFormState(FormName.BrowseQuestionsForm, values))
          // if (res.data.count > 0) scrollToQuestionListSection()
        }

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
