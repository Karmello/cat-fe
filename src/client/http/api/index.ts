import axios from 'axios'

import { REQUEST_TIMEOUT } from 'utils/index'

import {
  requestInterceptor,
  requestErrorInterceptor,
  responseInterceptor,
  responseErrorInterceptor,
} from './interceptors/index'

const instance = axios.create({ timeout: REQUEST_TIMEOUT })

instance.interceptors.request.use(requestInterceptor, requestErrorInterceptor)
instance.interceptors.response.use(responseInterceptor, responseErrorInterceptor)

export default instance
