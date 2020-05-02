import { AxiosError } from 'axios'
import { getStore } from 'client/store'
import { httpResponseError, setError, toggleLoading } from 'client/store/actions'
import { getPageConfigByKey } from 'client/helpers'
import { getHistory } from 'client/render'
import { PageKey, REQUEST_DELAY } from 'utils/index'

export default (err: AxiosError) => {
  //
  const { dispatch } = getStore()
  const { push } = getHistory()

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      dispatch(httpResponseError(err))
      dispatch(setError())
      dispatch(toggleLoading(false))
      push(getPageConfigByKey(PageKey.ErrorPage).path)
      reject(err)
    }, REQUEST_DELAY)
  })
}
