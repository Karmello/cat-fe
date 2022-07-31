import axios from 'axios'

import { REQUEST_TIMEOUT } from 'client/utils'

import requestInterceptor from './interceptors/request'
import requestErrorInterceptor from './interceptors/requestError'
import responseInterceptor from './interceptors/response'
import responseErrorInterceptor from './interceptors/responseError'

const instance = axios.create({ timeout: REQUEST_TIMEOUT })

instance.interceptors.request.use(requestInterceptor, requestErrorInterceptor)
instance.interceptors.response.use(responseInterceptor, responseErrorInterceptor)

export default instance
