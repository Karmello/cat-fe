import { getStore } from 'client/store'
import { httpResponse, storeFreshQuestionData, storeQuestionsData } from 'client/store/actions'
import { ApiUrlPath } from 'utils/index'

export default res => {
  //
  const { dispatch } = getStore()

  if ([ApiUrlPath.CreateQuestion, ApiUrlPath.UpdateQuestion].includes(res.config.url)) {
    dispatch(storeFreshQuestionData(res.data))
  } else if (res.config.url === ApiUrlPath.ReadQuestions) {
    dispatch(storeQuestionsData(res.data))
  }

  dispatch(httpResponse(res))

  return res
}
