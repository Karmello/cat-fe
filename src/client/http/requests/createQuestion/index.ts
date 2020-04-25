import values from 'lodash/values'

import axios from 'client/http'
import { T_QuestionModel, ApiUrlPath, MIN_LOAD_TIME } from 'utils/index'

export default async (question: T_QuestionModel): Promise<any> => {
  //
  const body = {
    ...question,
    answers: values(question.answers),
  }

  const res = await Promise.all([
    axios.post(ApiUrlPath.CreateQuestion, body),
    new Promise(resolve => setTimeout(resolve, MIN_LOAD_TIME)),
  ])

  return res[0]
}
