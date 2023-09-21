import times from 'lodash/times'

import {
  IQuestion,
  MIN_NUM_OF_QUESTION_OPTIONS,
  MAX_NUM_OF_QUESTION_OPTIONS,
} from 'atw-shared/utils'

import {
  CreateQuestionFormValues,
  QuestionSubmitFormValues,
  QuestionType,
} from 'client/utils'

export const getCreateQuestionInitialValues = (): CreateQuestionFormValues => {
  const values = {
    type: QuestionType.Ranking,
    categories: [],
    text: '',
    options: undefined,
    selectableOptions: MIN_NUM_OF_QUESTION_OPTIONS,
    exactNumOfSelectableOptions: true,
    numOfSelectableOptions: {
      exact: 1,
      min: 1,
      max: 2,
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
