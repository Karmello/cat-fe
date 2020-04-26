import { getStore } from 'client/store'

import {
  toggleLoading,
  httpResponse,
  storeFreshQuestion,
  storeQuestions,
} from 'client/store/actions'

import { ApiUrlPath } from 'utils/index'

export default res => {
  //
  const { dispatch } = getStore()

  dispatch(httpResponse(res))

  dispatch(toggleLoading(false)).then(() => {
    if ([ApiUrlPath.CreateQuestion, ApiUrlPath.UpdateQuestion].includes(res.config.url)) {
      dispatch(storeFreshQuestion(res.data))
    } else if (res.config.url === ApiUrlPath.ReadQuestions) {
      dispatch(storeQuestions(res.data))
    }
  })

  return res
}
