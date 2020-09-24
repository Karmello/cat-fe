import { AxiosError } from 'axios'
import { getStore } from 'client/store'
import { toggleLoading, httpRequestError } from 'client/store/actions'
import { getPageByKey } from 'client/helpers'
import { getHistory } from 'client/render'
import { Env } from 'shared/utils/index'
import { PageKey, REQUEST_DELAY } from 'utils/index'

export default (err: AxiosError) => {
  //
  const { dispatch } = getStore()
  const { push } = getHistory()

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      dispatch(httpRequestError(err))
      dispatch(toggleLoading(false))
      push(getPageByKey(PageKey.ErrorPage).path)
      if (process.env.NODE_ENV !== Env.Test) reject(err)
    }, REQUEST_DELAY)
  })
}
