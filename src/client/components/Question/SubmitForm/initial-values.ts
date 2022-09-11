import times from 'lodash/times'

import { IQuestion, MAX_NUM_OF_ANSWERS } from 'atw-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'

export default (question?: IQuestion): QuestionSubmitFormValues => {
  const values = {
    votes: {},
  }

  times(MAX_NUM_OF_ANSWERS, i => {
    values.votes[i] = false
  })

  if (question) {
    if (question.options.multipleChoice) {
      times(MAX_NUM_OF_ANSWERS, i => {
        values.votes[i] = question.voting.requestor.includes(i)
      })
    } else {
      values.votes[question.voting.requestor[0]] = true
    }
  }

  return values
}
