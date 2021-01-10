import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { FormName, TBrowseQuestionsFormValues } from 'utils/index'
import { getDelayReqPromise, getQuestionsReqParams } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { storeQuestionsData, storeFormState } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default async (values: TBrowseQuestionsFormValues, activePage: number): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, form, remoteData } = getState()

  const params = getQuestionsReqParams(
    values,
    activePage,
    Boolean(form[FormName.BrowseQuestionsForm].userFilter),
    remoteData
  )

  await Promise.all([
    api.get(environment.API_PATH + ApiUrlPath.GetQuestions, { params }),
    getDelayReqPromise(),
  ]).then(
    res => {
      // storing data
      dispatch(storeQuestionsData((res[0] as AxiosResponse).data))

      if (res[0].data.count > 0) {
        document.getElementById('questionListSection').scrollIntoView()
      } else {
        dispatch(storeFormState(FormName.BrowseQuestionsForm, values))
      }
    },
    err => dispatch(storeFormState(FormName.BrowseQuestionsForm, values))
  )
}
