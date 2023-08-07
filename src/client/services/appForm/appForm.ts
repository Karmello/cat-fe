import times from 'lodash/times'

import { IQuestion, MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'atw-shared/utils'
import { CreateQuestionFormValues, QuestionSubmitFormValues } from 'client/utils'

export const getCreateQuestionInitialValues = (): CreateQuestionFormValues => {
  const values = {
    categories: [],
    text: '',
    answers: undefined,
    numOfAnswers: MIN_NUM_OF_ANSWERS,
    exactNumOfVotes: true,
    numOfVotes: {
      exact: 1,
      min: 1,
      max: 2,
    },
  }

  values.answers = {}

  times(MAX_NUM_OF_ANSWERS, i => {
    values.answers[i + 1] = ''
  })

  return values
}

export const getSubmitQuestionInitialValues = (
  question?: IQuestion
): QuestionSubmitFormValues => {
  const values = {
    votes: {},
  }

  times(MAX_NUM_OF_ANSWERS, i => {
    values.votes[i] = false
  })

  // when reanswering
  if (question) {
    times(question.answeredStats.byRequestor.length, i => {
      values.votes[question.answeredStats.byRequestor[i]] = true
    })
  }

  return values
}
