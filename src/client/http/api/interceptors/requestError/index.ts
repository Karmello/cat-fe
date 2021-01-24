import { AxiosError } from 'axios'

import { AppError } from 'shared/utils/index'
import { PageKey } from 'utils/index'
import { getStore } from 'client/store/index'
import { getDelayReqPromise, navigateTo } from 'client/helpers/index'

import {
  toggleLoading,
  toggleMakingRequest,
  httpRequestError,
  setError,
} from 'client/store/actions/index'

export default async (err: AxiosError) => {
  //
  const { dispatch } = getStore()

  dispatch(toggleMakingRequest(false))
  await getDelayReqPromise(err.response)

  // turning off app loader
  dispatch(toggleLoading(false))
  // going to error page
  dispatch(setError(AppError.SomethingWentWrong))
  navigateTo(PageKey.ErrorPage)

  dispatch(httpRequestError(err))
  return Promise.reject(err)
}
