import { AxiosResponse } from 'axios'

import { ApiUrlPath, Filter, SortBy } from 'shared/utils/index'
import { TStore, FormName, PageKey } from 'utils/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'
import { storeQuestionsData, resetQuestionsData } from 'client/store/actions/index'

export default (pageNo: number = 1): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app, form, remoteData } = getState() as TStore

  const { userFilter, filter, sortBy, keywords, keywordsMode } = form[FormName.BrowseQuestionsForm]

  const params = {} as {
    pageNo: number
    userId: string
    filter: Filter
    sortBy: SortBy
    keywords: string
    keywordsMode: string
  }

  if (app.currentPageKey === PageKey.HomePage) {
    params.filter = Filter.Top
  } else {
    params.pageNo = pageNo
    params.filter = filter

    if (sortBy) params.sortBy = sortBy

    if (keywords) {
      params.keywords = keywords
      params.keywordsMode = keywordsMode
    }

    if (userFilter) {
      params.userId = userFilter._id
    } else if (filter === Filter.Created) {
      params.userId = remoteData.user._id
    }
  }

  return new Promise(async (resolve, reject) => {
    await api.get(environment.API_PATH + ApiUrlPath.Questions, { params }).then(
      (res: AxiosResponse) => {
        dispatch(resetQuestionsData())
        dispatch(storeQuestionsData(res.data, app.currentPageKey))
        resolve(res)
      },
      err => {
        dispatch(resetQuestionsData())
        reject(err)
      }
    )
  })
}
