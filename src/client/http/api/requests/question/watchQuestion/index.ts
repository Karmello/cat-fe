import { AxiosResponse } from 'axios'

import { ApiUrlPath, Filter } from 'shared/utils/index'
import { PageKey, FormName } from 'utils/index'
import { storeUpdatedQuestion } from 'client/store/actions/index'
import { getDelayReqPromise } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'

export default (questionId: string): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app, form } = getState()

  return new Promise(async (resolve, reject) => {
    await Promise.all([
      api.put(environment.API_PATH + ApiUrlPath.WatchQuestion, undefined, {
        params: {
          _id: questionId,
        },
      }),
      getDelayReqPromise(),
    ]).then(
      res => {
        // storing updated data
        dispatch(storeUpdatedQuestion((res[0] as AxiosResponse).data))

        // refreshing list
        if (
          app.currentPageKey === PageKey.BrowseQuestionsPage &&
          form[FormName.BrowseQuestionsForm].filter === Filter.Watched
        ) {
          document.getElementById('hiddenSearchQuestionsButton').click()
        }

        resolve(res[0])
      },
      err => reject(err)
    )
  })
}
