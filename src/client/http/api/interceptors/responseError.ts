import { AxiosError } from 'axios'
import get from 'lodash/get'

import { AppError } from 'atw-shared/utils'
import { PageKey, ModalName } from 'client/utils'
import { getStore } from 'client/store'
import { getDelayReqPromise, navigateTo } from 'client/helpers'

import {
  httpResponseError,
  toggleLoading,
  toggleModal,
  setError,
  toggleMakingRequest,
} from 'client/store/actions'

export default async (err: AxiosError) => {
  //
  const { dispatch } = getStore()

  await getDelayReqPromise(err.response)

  // turning off app loader
  dispatch(toggleLoading(false))

  // making sure question modal is closed
  dispatch(toggleModal(ModalName.QuestionModal, false, null))

  // checking for app error
  if (Object.values(AppError).includes(get(err, 'response.data', null))) {
    dispatch(setError(err.response.data))
    navigateTo(PageKey.ErrorPage, null, true)
  }

  dispatch(httpResponseError(err))
  dispatch(toggleMakingRequest(false))

  return Promise.reject(err)
}
