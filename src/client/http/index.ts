import axios from 'axios'

import { REQUEST_TIMEOUT } from 'utils/index'

import {
  requestInterceptor,
  requestErrorInterceptor,
  responseInterceptor,
  responseErrorInterceptor,
} from 'client/http/interceptors'

const instance = axios.create({
  baseURL: process.env.API_URL,
  timeout: REQUEST_TIMEOUT,
})

instance.interceptors.request.use(requestInterceptor, requestErrorInterceptor)
instance.interceptors.response.use(responseInterceptor, responseErrorInterceptor)

export default instance

export { default as authenticateUserRequest } from './requests/authenticateUser'
export { default as createQuestionRequest } from './requests/createQuestion'
export { default as readQuestionsRequest } from './requests/readQuestions'
export { default as readTopQuestionsRequest } from './requests/readTopQuestions'
export { default as readOwnQuestionsRequest } from './requests/readOwnQuestions'
export { default as readQuestionRequest } from './requests/readQuestion'
export { default as updateQuestionRequest } from './requests/updateQuestion'
