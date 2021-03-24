import get from 'lodash/get'

import { IQuestion } from 'shared/utils/index'

export default (question: IQuestion) =>
  question.answers.some(answer => get(answer, 'votesInfo.didVote', false))
