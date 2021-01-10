import { AxiosError } from 'axios'

import { REQUEST_DELAY, PageKey, PageError, ModalName } from 'utils/index'
import { getStore } from 'client/store/index'
import { getHistory } from 'client/render/index'
import { getPageByKey } from 'client/helpers/index'
import { httpResponseError, toggleLoading, toggleModal, setError } from 'client/store/actions/index'

export default (err: AxiosError) => {
  //
  const { push } = getHistory()
  const { dispatch, getState } = getStore()
  const { configuration } = getState()

  return new Promise((resolve, reject) => {
    //
    setTimeout(() => {
      // turning off app loader
      dispatch(toggleLoading(false))

      // making sure question modal is closed
      dispatch(toggleModal(ModalName.QuestionModal, false, null))

      // setting error type
      if (err.response.status === 401 && configuration.authToken) {
        dispatch(setError(PageError.TokenExpired))
      } else {
        dispatch(setError(PageError.SomethingWentWrong))
      }

      // going to error page
      push(getPageByKey(PageKey.ErrorPage).path)

      dispatch(httpResponseError(err))
      reject(err)
      //
    }, REQUEST_DELAY)
  })
}
