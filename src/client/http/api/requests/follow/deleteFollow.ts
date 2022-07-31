import { ApiUrlPath, Filter, IQuestion } from 'shared/utils/index'
import { PageKey, FormName, ModalName } from 'utils/index'
import { storeQuestionData, toggleModal } from 'client/store/actions/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'
import { submitBrowseQuestionsForm } from 'client/helpers/index'

export default (inputData: IQuestion): Promise<unknown> =>
  new Promise((resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { environment, app, form } = getState()

    api
      .delete(environment.API_PATH + ApiUrlPath.Follow, {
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
              isFollowedByRequestor: false,
            })
          )

          // refreshing list
          if (
            app.currentPageKey === PageKey.BrowseQuestionsPage &&
            form[FormName.BrowseQuestionsForm].filter === Filter.Followed
          ) {
            dispatch(toggleModal(ModalName.QuestionModal, false, null))
            submitBrowseQuestionsForm()
          }

          resolve(res)
        },
        err => reject(err)
      )
  })
