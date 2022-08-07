import { ApiUrlPath, AppError } from 'atw-shared/utils'
import { PageKey, ModalName } from 'client/utils'
import { api } from 'client/http'
import { toggleModal, resetQuestionsData, setError } from 'client/store/actions'
import { getStore } from 'client/store'
import { usePage } from 'client/hooks'

export default (_id: string): Promise<unknown> =>
  new Promise((resolve, reject) => {
    const { navigateTo } = usePage()
    const { dispatch, getState } = getStore()
    const { environment, app } = getState()

    api
      .delete(environment.API_PATH + ApiUrlPath.Question, {
        params: { _id },
      })
      .then(
        res => {
          dispatch(toggleModal(ModalName.DeleteQuestionModal, false))

          const hiddenSearchQuestionsButton = document.getElementById(
            'hiddenSearchQuestionsButton'
          )

          switch (app.currentPageKey) {
            case PageKey.BrowseQuestionsPage:
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
              if (hiddenSearchQuestionsButton) hiddenSearchQuestionsButton.click()
              break
            case PageKey.QuestionPage:
              dispatch(resetQuestionsData())
              dispatch(setError(AppError.NoSuchQuestion))
              navigateTo(PageKey.ErrorPage)
              break
            case PageKey.CreateQuestionPage:
              dispatch(toggleModal(ModalName.QuestionModal, false, null))
              dispatch(resetQuestionsData())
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
