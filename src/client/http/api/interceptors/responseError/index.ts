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
  const { dispatch } = getStore()

  return new Promise((resolve, reject) => {
    //
    setTimeout(() => {
      // turning off app loader
      dispatch(toggleLoading(false))

      // making sure question modal is closed
      dispatch(toggleModal(ModalName.QuestionModal, false, null))

      // checking for app error
      if (Object.values(AppError).includes(err.response.data)) {
        dispatch(setError(err.response.data))
        push(getPageByKey(PageKey.ErrorPage).path)
      }

      dispatch(httpResponseError(err))
      reject(err)
      //
    }, REQUEST_DELAY)
  })
}
