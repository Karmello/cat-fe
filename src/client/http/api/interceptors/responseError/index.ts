import { AxiosError } from 'axios'

import { REQUEST_DELAY } from 'utils/index'
import { getStore } from 'client/store'
import { httpResponseError, toggleLoading, setCurrentQuestionId } from 'client/store/actions'

export default (err: AxiosError) => {
  //
  const { dispatch } = getStore()

  return new Promise((resolve, reject) => {
    //
    setTimeout(() => {
      //
      dispatch(httpResponseError(err))
      dispatch(toggleLoading(false))
      dispatch(setCurrentQuestionId(null))

      reject(err)
      //
    }, REQUEST_DELAY)
  })
}
