import { AxiosError } from 'axios'

import { AppError } from 'shared/utils/index'
import { REQUEST_DELAY, PageKey, ModalName } from 'utils/index'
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

      console.log(err.response.status)
      console.log(configuration.authToken)

      // setting error type
      if (err.response.status === 401 && configuration.authToken) {
        dispatch(setError(AppError.TokenExpired))
        push(getPageByKey(PageKey.ErrorPage).path)
      } else {
        // dispatch(setError(AppError.SomethingWentWrong))
        // push(getPageByKey(PageKey.ErrorPage).path)
      }

      dispatch(httpResponseError(err))
      reject(err)
      //
    }, REQUEST_DELAY)
  })
}
