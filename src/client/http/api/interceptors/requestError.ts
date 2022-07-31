import { AxiosError } from 'axios'

import { AppError } from 'atw-shared/utils'
import { PageKey } from 'client/utils'
import { geStore } from 'client/store'
import { getDelayReqPromise, navigateTo } from 'client/helpers'

import {
  toggleLoading,
  httpRequestError,
  setError,
  toggleMakingRequest,
} from 'client/store/actions'

export default async (err: AxiosError) => {
  //
  const { dispatch } = geStore()

  await getDelayReqPromise(err.response)

  // turning off app loader
  dispatch(toggleLoading(false))
  // going to error page
  dispatch(setError(AppError.SomethingWentWrong))
  navigateTo(PageKey.ErrorPage)

  dispatch(httpRequestError(err))
  dispatch(toggleMakingRequest(false))

  return Promise.reject(err)
}
