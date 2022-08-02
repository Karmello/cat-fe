import { AxiosResponse } from 'axios'

import { ApiUrlPath, Filter, SortBy } from 'atw-shared/utils'
import { State, FormName, PageKey } from 'client/utils'
import { getStore } from 'client/store'
import { api } from 'client/http'
import { storeQuestionsData, resetQuestionsData } from 'client/store/actions'

export default (pageNo = 1): Promise<unknown> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app, form, api: apiData } = getState() as State

  const { userFilter, filter, sortBy, keywords, keywordsMode } =
    form[FormName.BrowseQuestionsForm]

  const params = {} as {
    pageNo: number
    userId: string
    filter: Filter
    sortBy: SortBy
    keywords: string
    keywordsMode: string
  }

  if (app.currenPageKey === PageKey.HomePage) {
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
      params.userId = apiData.user._id.toString()
    }
  }

  return new Promise((resolve, reject) => {
    api.get(environment.API_PATH + ApiUrlPath.Questions, { params }).then(
      (res: AxiosResponse) => {
        dispatch(storeQuestionsData(res.data))
        resolve(res)
      },
      err => {
        dispatch(resetQuestionsData())
        reject(err)
      }
    )
  })
}
