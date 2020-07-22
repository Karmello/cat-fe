import axios from 'axios'

import { REQUEST_TIMEOUT } from 'utils/index'

import {
  requestInterceptor,
  requestErrorInterceptor,
  responseInterceptor,
  responseErrorInterceptor,
} from './interceptors/index'

const instance = axios.create({
  timeout: REQUEST_TIMEOUT,
  // paramsSerializer: ({ query, skip, limit, sort }) => {
  //   let str = ''
  //   const q = JSON.stringify(query)
  //   if (q !== '{}') str += `query=${q}`
  //   str += `skip=${skip}&limit=${limit}&sort=${JSON.stringify(sort)}`

  //   str = str.replace(/\"/g, "'")

  //   console.log(str)
  //   return str
  // },
})

instance.interceptors.request.use(requestInterceptor, requestErrorInterceptor)
instance.interceptors.response.use(responseInterceptor, responseErrorInterceptor)

export default instance
