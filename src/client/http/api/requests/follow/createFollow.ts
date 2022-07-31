import { ApiUrlPath, Filter, IQuestion } from 'atw-shared/utils'
import { PageKey, FormName } from 'client/utils'
import { storeQuestionData } from 'client/store/actions'
import { getStore } from 'client/store'
import { api } from 'client/http'
import { submitBrowseQuestionsForm } from 'client/helpers'

export default (inputData: IQuestion): Promise<unknown> =>
  new Promise((resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { environment, app, form } = getState()

    api
      .post(environment.API_PATH + ApiUrlPath.Follow, undefined, {
        params: {
          _id: inputData._id,
        },
      })
      .then(
        res => {
          // storing updated data
          dispatch(
            storeQuestionData({
              ...inputData,
              isFollowedByRequestor: true,
            })
          )

          // refreshing list
          if (
            app.currentPageKey === PageKey.BrowseQuestionsPage &&
            form[FormName.BrowseQuestionsForm].filter === Filter.Followed
          ) {
            submitBrowseQuestionsForm()
          }

          resolve(res)
        },
        err => reject(err)
      )
  })
