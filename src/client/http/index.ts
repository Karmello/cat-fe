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

export { default as authenticateUserRequest } from './requests/user/authenticateUser'
export { default as registerUserRequest } from './requests/user/registerUser'

export { default as createQuestionRequest } from './requests/question/createQuestion'
export { default as readQuestionsRequest } from './requests/question/readQuestions'
export { default as readTopQuestionsRequest } from './requests/question/readTopQuestions'
export { default as readOwnQuestionsRequest } from './requests/question/readOwnQuestions'
export { default as readQuestionRequest } from './requests/question/readQuestion'
export { default as updateQuestionRequest } from './requests/question/updateQuestion'
