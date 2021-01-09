import { AxiosError } from 'axios'

import { REQUEST_DELAY, PageKey } from 'utils/index'
import { httpResponseError, toggleLoading, setCurrentQuestionId } from 'client/store/actions'
import { getStore } from 'client/store'
import { getHistory } from 'client/render'
import { getPageByKey } from 'client/helpers'

export default (err: AxiosError) => {
  //
  const { push } = getHistory()
  const { dispatch, getState } = getStore()
  const { currentPageKey } = getState().app

  return new Promise((resolve, reject) => {
    //
    setTimeout(() => {
      //
      dispatch(httpResponseError(err))
      dispatch(toggleLoading(false))
      dispatch(setCurrentQuestionId(null))

      if (err.response.status === 401 && currentPageKey !== PageKey.AuthPage) {
        push(getPageByKey(PageKey.ErrorPage).path + '?code=401')
      }

      reject(err)
      //
    }, REQUEST_DELAY)
  })
}
