import { AxiosError } from 'axios'

import { Error } from 'shared/utils/index'
import { PageKey, REQUEST_DELAY } from 'utils/index'
import { getStore } from 'client/store/index'
import { toggleLoading, httpRequestError, setError } from 'client/store/actions/index'
import { getPageByKey } from 'client/helpers/index'
import { getHistory } from 'client/render/index'

export default (err: AxiosError) => {
  //
  const { dispatch } = getStore()
  const { push } = getHistory()

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // turning off app loader
      dispatch(toggleLoading(false))
      // going to error page
      dispatch(setError(Error.SomethingWentWrong))
      push(getPageByKey(PageKey.ErrorPage).path)

      dispatch(httpRequestError(err))
      reject(err)
    }, REQUEST_DELAY)
  })
}
