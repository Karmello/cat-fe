import { getStore } from 'client/store'
import { httpResponseError } from 'client/store/actions'
import { getPageConfigByKey } from 'client/helpers'
import { getHistory } from 'client/render'
import { PageKey } from 'utils/index'

export default err => {
  //
  const { dispatch } = getStore()
  const { push } = getHistory()

  dispatch(httpResponseError(err))
  push(getPageConfigByKey(PageKey.ErrorPage).path)

  return Promise.reject(err)
}
