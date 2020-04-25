import values from 'lodash/values'
import toPairs from 'lodash/toPairs'
import sortBy from 'lodash/sortBy'
import fromPairs from 'lodash/fromPairs'

import axios from 'client/http'
import { T_QuestionModel, ApiUrlPath, MIN_LOAD_TIME } from 'utils/index'

export default async (question: T_QuestionModel): Promise<any> => {
  //
  const selected = values(fromPairs(sortBy(toPairs(question.answers), 0)))
    .map((v, i) => (v ? i : null))
    .filter(v => v !== null)

  const body = {
    _id: question._id,
    selected,
  }

  const res = await Promise.all([
    axios.put(ApiUrlPath.UpdateQuestion, body),
    new Promise(resolve => setTimeout(resolve, MIN_LOAD_TIME)),
  ])

  return res[0]
}
