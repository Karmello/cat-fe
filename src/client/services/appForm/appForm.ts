import times from 'lodash/times'

import { IQuestion, MAX_NUM_OF_QUESTION_OPTIONS } from 'atw-shared/utils'

import { CreateQuestionFormValues, QuestionSubmitFormValues } from 'client/utils'

export const getCreateQuestionInitialValues = (): CreateQuestionFormValues => {
  const values = {
    categories: [],
    text: '',
    options: undefined,
    numOfOptions: 2,
    exactSelectableOptions: true,
    selectableOptions: {
      exact: 1,
      range: {
        min: 1,
        max: 2,
      },
    },
    canBeReanswered: true,
  }

  values.options = {}

  times(MAX_NUM_OF_QUESTION_OPTIONS, i => {
    values.options[i + 1] = ''
  })

  return values
}

export const getSubmitQuestionInitialValues = (
  question?: IQuestion
): QuestionSubmitFormValues => {
  const values = {
    votes: {},
  }

  times(question?.options.length, i => {
    values.votes[i] = false
  })

  // when reanswering
  if (question?.answeredStats) {
    times(question.answeredStats.byRequestor.length, i => {
      values.votes[question.answeredStats.byRequestor[i]] = true
    })
  }

  return values
}
