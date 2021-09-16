import { AxiosError } from 'axios'
import get from 'lodash/get'

import { AppError } from 'shared/utils/index'
import { PageKey, ModalName } from 'utils/index'
import { getStore } from 'client/store/index'
import { getDelayReqPromise, navigateTo } from 'client/helpers/index'

import {
  httpResponseError,
  toggleLoading,
  toggleModal,
  setError,
  toggleMakingRequest,
} from 'client/store/actions/index'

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
