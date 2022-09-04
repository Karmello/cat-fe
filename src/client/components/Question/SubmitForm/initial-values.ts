import times from 'lodash/times'

import { IQuestion, MAX_NUM_OF_ANSWERS } from 'atw-shared/utils'

export default (question?: IQuestion) => {
  const values = {
    answers: [],
    answer: '',
  }

  if (!question) {
    times(MAX_NUM_OF_ANSWERS, () => {
      values.answers.push({ selected: false })
    })
  } else {
    if (question.options.multipleChoice) {
      times(MAX_NUM_OF_ANSWERS, i => {
        values.answers.push({ selected: question.voting.requestor.includes(i) })
      })
    } else {
      values.answer = String(question.voting.requestor[0])
    }
  }

  return values
}
