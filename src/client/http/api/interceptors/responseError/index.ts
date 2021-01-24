import { AxiosError } from 'axios'

import { AppError } from 'shared/utils/index'
import { PageKey, ModalName } from 'utils/index'
import { getStore } from 'client/store/index'
import { getHistory } from 'client/render/index'
import { getPageByKey, getDelayReqPromise } from 'client/helpers/index'
import { httpResponseError, toggleLoading, toggleModal, setError } from 'client/store/actions/index'

export default async (err: AxiosError) => {
  //
  const { push } = getHistory()
  const { dispatch } = getStore()

  await getDelayReqPromise(err.response)

  // turning off app loader
  dispatch(toggleLoading(false))

  // making sure question modal is closed
  dispatch(toggleModal(ModalName.QuestionModal, false, null))

  // checking for app error
  if (Object.values(AppError).includes(err.response.data)) {
    dispatch(setError(err.response.data))
    push(getPageByKey(PageKey.ErrorPage).path)
  }

  dispatch(httpResponseError(err))
  return Promise.reject(err)
}
