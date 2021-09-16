import { AxiosResponse } from 'axios'

import { ApiUrlPath, Filter, SortBy } from 'shared/utils/index'
import { FormName, TBrowseQuestionsFormValues, TStore, PageKey } from 'utils/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'
import { storeQuestionsData, storeFormState, resetQuestionsData } from 'client/store/actions/index'

export default (values: TBrowseQuestionsFormValues, activePage: number = 1): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app, form, remoteData } = getState() as TStore

  const params = {
    pageNo: activePage,
    filter: values.filter,
  } as {
    pageNo: number
    userId: string
    filter: Filter
    sortBy: SortBy
    keywords: string
    keywordsMode: string
  }

  const userFilter = form[FormName.BrowseQuestionsForm].userFilter

  if (values.filter === Filter.Created) {
    params.sortBy = values.sortBy
    if (userFilter) {
      params.userId = userFilter._id
    } else if (remoteData.user) {
      params.userId = remoteData.user._id
    }
  } else {
    params.sortBy = null
  }

  if (values.keywords) params.keywords = values.keywords
  if (values.keywordsMode) params.keywordsMode = values.keywordsMode

  return new Promise(async (resolve, reject) => {
    await api.get(environment.API_PATH + ApiUrlPath.Questions, { params }).then(
      (res: AxiosResponse) => {
        // storing data
        dispatch(resetQuestionsData())
        dispatch(storeQuestionsData(res.data, app.currentPageKey))

        if (app.currentPageKey === PageKey.BrowseQuestionsPage) {
          dispatch(
            storeFormState(FormName.BrowseQuestionsForm, {
              sortBy: params.sortBy,
            })
          )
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
