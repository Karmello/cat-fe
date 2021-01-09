import { ApiUrlPath } from 'shared/utils/index'
import { PageKey } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers/index'
import { api } from 'client/http/index'
import { setCurrentQuestionId, resetQuestionsData } from 'client/store/actions/index'
import { getStore } from 'client/store/index'

export default async (_id: string): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app } = getState()

  const res = await Promise.all([
    api.delete(environment.API_PATH + ApiUrlPath.DeleteQuestion, {
      params: { _id },
    }),
    getDelayReqPromise(),
  ])

  switch (app.currentPageKey) {
    case PageKey.BrowseQuestionsPage:
      dispatch(setCurrentQuestionId(null))
      const hiddenSearchQuestionsButton = document.getElementById('hiddenSearchQuestionsButton')
      if (hiddenSearchQuestionsButton) hiddenSearchQuestionsButton.click()
      break
    case PageKey.QuestionPage:
      dispatch(resetQuestionsData())
      break
  }

  return res[0]
}
