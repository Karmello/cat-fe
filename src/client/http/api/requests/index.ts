/* istanbul ignore file */

// common
export { default as getActivationLink } from './common/getActivationLink/index'
export { default as readStats } from './common/readStats/index'

// user
export { default as authenticateUserRequest } from './user/authenticateUser/index'
export { default as readUser } from './user/readUser/index'
export { default as saveUserRequest } from './user/saveUser/index'
export { default as updatePasswordRequest } from './user/updatePassword/index'

// question
export { default as answerQuestionRequest } from './question/answerQuestion/index'
export { default as createQuestionRequest } from './question/createQuestion/index'
export { default as deleteQuestionRequest } from './question/deleteQuestion/index'
export { default as getQuestionRequest } from './question/getQuestion/index'
export { default as getQuestionsRequest } from './question/getQuestions/index'
export { default as reportQuestionRequest } from './question/reportQuestion/index'
export { default as watchQuestionRequest } from './question/watchQuestion/index'
