import { AxiosError } from 'axios'

import { REQUEST_DELAY, PageKey, PageError } from 'utils/index'
import { getStore } from 'client/store/index'
import { getHistory } from 'client/render/index'
import { getPageByKey } from 'client/helpers/index'

import {
  httpResponseError,
  toggleLoading,
  setCurrentQuestionId,
  setError,
} from 'client/store/actions/index'

export default (err: AxiosError) => {
  //
  const { push } = getHistory()
  const { dispatch, getState } = getStore()
  const { configuration } = getState()

  return new Promise((resolve, reject) => {
    //
    setTimeout(() => {
      //
      dispatch(httpResponseError(err))
      dispatch(toggleLoading(false))
      dispatch(setCurrentQuestionId(null))

      if (err.response.status === 401 && configuration.authToken) {
        dispatch(setError(PageError.TokenExpired))
        push(getPageByKey(PageKey.ErrorPage).path)
      }

      reject(err)
      //
    }, REQUEST_DELAY)
  })
}
