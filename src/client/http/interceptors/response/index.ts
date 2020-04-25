import { getStore } from 'client/store'
import { toggleLoading, httpResponse, storeQuestion } from 'client/store/actions'
import { ApiUrlPath } from 'utils/index'

export default res => {
  //
  const { dispatch } = getStore()

  dispatch(httpResponse(res))

  if ([ApiUrlPath.CreateQuestion, ApiUrlPath.UpdateQuestion].includes(res.config.url)) {
    dispatch(storeQuestion(res.data))
  }

  dispatch(toggleLoading(false))

  return res
}
