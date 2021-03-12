import axios from 'axios'

import { REQUEST_TIMEOUT } from 'utils/index'

import requestInterceptor from './interceptors/request.interceptor'
import requestErrorInterceptor from './interceptors/requestError.interceptor'
import responseInterceptor from './interceptors/response.interceptor'
import responseErrorInterceptor from './interceptors/responseError.interceptor'

const instance = axios.create({ timeout: REQUEST_TIMEOUT })

instance.interceptors.request.use(requestInterceptor, requestErrorInterceptor)
instance.interceptors.response.use(responseInterceptor, responseErrorInterceptor)

export default instance
