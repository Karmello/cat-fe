import axios from 'axios'

import { getStore } from 'client/store'
import { httpRequest, httpResponse } from 'client/store/actions'

const instance = axios.create({
  baseURL: process.env.API_URL,
  timeout: 1000,
})

instance.interceptors.request.use(
  config => {
    getStore().dispatch(httpRequest(config))
    return config
  },
  err => {
    return Promise.reject(err)
  }
)

instance.interceptors.response.use(
  res => {
    getStore().dispatch(httpResponse(res))
    return res
  },
  err => {
    return Promise.reject(err)
  }
)

export default instance

export { default as createQuestionRequest } from './requests/createQuestion'
