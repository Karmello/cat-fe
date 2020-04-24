import axios from 'axios'

import { getStore } from 'client/store'

import {
  toggleLoading,
  httpRequest,
  httpResponse,
  httpRequestError,
  httpResponseError,
} from 'client/store/actions'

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
    dispatch(httpRequestError(err))
    dispatch(toggleLoading(false))
    return Promise.reject(err)
  }
)

instance.interceptors.response.use(
  res => {
    const { dispatch } = getStore()
    dispatch(httpResponse(res))
    dispatch(toggleLoading(false))
    return res
  },
  err => {
    const { dispatch } = getStore()
    dispatch(httpResponseError(err))
    dispatch(toggleLoading(false))
    return Promise.reject(err)
  }
)

export default instance

export { default as createQuestionRequest } from './requests/createQuestion'
export { default as createAnswerRequest } from './requests/createAnswer'
