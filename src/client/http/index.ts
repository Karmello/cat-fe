import axios from 'axios'

import { getStore } from 'client/store'
import { storeQuestion } from 'client/store/actions'
import { getHistory } from 'client/pages'
import { getPageConfigByKey } from 'client/helpers'
import { PageKey, ApiUrlPath } from 'utils/index'

import {
  toggleLoading,
  httpRequest,
  httpResponse,
  httpRequestError,
  httpResponseError,
} from 'client/store/actions'

const goToErrorPage = (dispatch, push) =>
  dispatch(toggleLoading(false)).then(() => push(getPageConfigByKey(PageKey.ErrorPage).path))

const instance = axios.create({
  baseURL: process.env.API_URL,
  timeout: 1000,
})

instance.interceptors.request.use(
  config => {
    const { dispatch } = getStore()
    dispatch(toggleLoading(true))
    dispatch(httpRequest(config))
    return config
  },
  err => {
    const { dispatch } = getStore()
    const { push } = getHistory()
    dispatch(httpRequestError(err))
    goToErrorPage(dispatch, push)
    return Promise.reject(err)
  }
)

instance.interceptors.response.use(
  res => {
    const { dispatch } = getStore()
    dispatch(httpResponse(res))
    if (res.config.url === ApiUrlPath.CreateQuestion) dispatch(storeQuestion(res.data))
    dispatch(toggleLoading(false))
    return res
  },
  err => {
    const { dispatch } = getStore()
    const { push } = getHistory()
    dispatch(httpResponseError(err))
    goToErrorPage(dispatch, push)
    return Promise.reject(err)
  }
)

export default instance

export { default as createQuestionRequest } from './requests/createQuestion'
export { default as updateQuestionRequest } from './requests/updateQuestion'
