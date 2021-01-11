import { ApiUrlPath } from 'shared/utils/index'
import { PageKey, PageError, ModalName } from 'utils/index'
import { getDelayReqPromise, getPageByKey } from 'client/helpers/index'
import { api } from 'client/http/index'
import { toggleModal, resetQuestionsData, setError } from 'client/store/actions/index'
import { getStore } from 'client/store/index'
import { getHistory } from 'client/render/index'

export default (_id: string): Promise<any> =>
  new Promise(async (resolve, reject) => {
    //
    const { push } = getHistory()
    const { dispatch, getState } = getStore()
    const { environment, app } = getState()

    await Promise.all([
      api.delete(environment.API_PATH + ApiUrlPath.DeleteQuestion, {
        params: { _id },
      }),
      getDelayReqPromise(),
    ]).then(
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
            dispatch(setError(PageError.NoSuchQuestionError))
            push(getPageByKey(PageKey.ErrorPage).path)
            break
        }

        resolve(res[0])
      },
      err => reject(err)
    )
  })
