import { AxiosError } from 'axios'

import { AppError } from 'shared/utils/index'
import { PageKey } from 'utils/index'
import { getStore } from 'client/store/index'
import { toggleLoading, httpRequestError, setError } from 'client/store/actions/index'
import { getPageByKey, getDelayReqPromise } from 'client/helpers/index'
import { getHistory } from 'client/render/index'

export default async (err: AxiosError) => {
  //
  const { dispatch } = getStore()
  const { push } = getHistory()

  await getDelayReqPromise(err.response)

  // turning off app loader
  dispatch(toggleLoading(false))
  // going to error page
  dispatch(setError(AppError.SomethingWentWrong))
  push(getPageByKey(PageKey.ErrorPage).path)

  dispatch(httpRequestError(err))
  return Promise.reject(err)
}
