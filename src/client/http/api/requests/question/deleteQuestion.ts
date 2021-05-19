import { ApiUrlPath, AppError } from 'shared/utils/index'
import { PageKey, ModalName } from 'utils/index'
import { navigateTo } from 'client/helpers/index'
import { api } from 'client/http/index'
import { toggleModal, resetQuestionsData, setError } from 'client/store/actions/index'
import { getStore } from 'client/store/index'

export default (_id: string): Promise<any> =>
  new Promise(async (resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { environment, app } = getState()

    await api
      .delete(environment.API_PATH + ApiUrlPath.DeleteQuestion, {
        params: { _id },
      })
      .then(
        res => {
          //
          dispatch(toggleModal(ModalName.DeleteQuestionModal, false))

          switch (app.currentPageKey) {
            case PageKey.BrowseQuestionsPage:
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
              const hiddenSearchQuestionsButton = document.getElementById(
                'hiddenSearchQuestionsButton'
              )
              if (hiddenSearchQuestionsButton) hiddenSearchQuestionsButton.click()
              break
            case PageKey.QuestionPage:
              dispatch(resetQuestionsData())
              dispatch(setError(AppError.NoSuchQuestionError))
              navigateTo(PageKey.ErrorPage)
              break
          }

          resolve(res)
        },
        err => {
          dispatch(toggleModal(ModalName.DeleteQuestionModal, false))
          reject(err)
        }
      )
  })
