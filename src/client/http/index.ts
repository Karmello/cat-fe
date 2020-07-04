import axios, { AxiosInstance } from 'axios'

import { REQUEST_TIMEOUT } from 'utils/index'

import {
  requestInterceptor,
  requestErrorInterceptor,
  responseInterceptor,
  responseErrorInterceptor,
} from 'client/http/interceptors'

let instance = {} as AxiosInstance

export const configureAxiosInstance = (apiUrl: string) => {
  Object.assign(
    instance,
    axios.create({
      baseURL: apiUrl,
      timeout: REQUEST_TIMEOUT,
    })
  )

  instance.interceptors.request.use(requestInterceptor, requestErrorInterceptor)
  instance.interceptors.response.use(responseInterceptor, responseErrorInterceptor)
}

export * from './requests/index'
export default instance
