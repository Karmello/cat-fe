import { AxiosResponse } from 'axios'

import { ApiUrlPath, Filter, IQuestion } from 'shared/utils/index'
import { PageKey, FormName, ModalName } from 'utils/index'
import { storeUpdatedQuestion, toggleModal } from 'client/store/actions/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'
import { submitBrowseQuestionsForm } from 'client/helpers/index'

export default (inputData: IQuestion): Promise<any> =>
  new Promise(async (resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { environment, app, form } = getState()

    await api
      .post(environment.API_PATH + ApiUrlPath.CreateFollow, undefined, {
        params: {
          _id: inputData._id,
        },
      })
      .then(
        res => {
          // storing updated data
          inputData.followsCollection.push(res.data)
          dispatch(storeUpdatedQuestion(inputData))

          // refreshing list
          if (
            app.currentPageKey === PageKey.BrowseQuestionsPage &&
            form[FormName.BrowseQuestionsForm].filter === Filter.Watched
          ) {
            if (!res.data.watched) dispatch(toggleModal(ModalName.QuestionModal, false, null))
            submitBrowseQuestionsForm()
          }

          resolve(res)
        },
        err => reject(err)
      )
  })
