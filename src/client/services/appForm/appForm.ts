import { TFunction } from 'i18next'
import times from 'lodash/times'

import {
  Filter,
  IQuestion,
  MAX_NUM_OF_QUESTION_OPTIONS,
  QuestionType,
} from 'atw-shared/utils'

import {
  APP_ICONS,
  CreateQuestionFormValues,
  QuestionSubmitFormValues,
} from 'client/utils'

export const getCreateQuestionInitialValues = (
  type = QuestionType.SingleChoice,
  categories = [],
  text = '',
  canBeReanswered = true
): CreateQuestionFormValues => {
  let numOfOptions = -1
  let numOfSelectableOptions = -1
  let rangeOfSelectableOptions = [-1, -1]

  switch (type) {
    case QuestionType.SingleChoice:
      numOfOptions = 2
      numOfSelectableOptions = 1
      break
    case QuestionType.MultiChoiceExact:
      numOfOptions = 10
      numOfSelectableOptions = 5
      break
    case QuestionType.MultiChoiceRange:
      numOfOptions = 5
      rangeOfSelectableOptions = [1, 5]
      break
    case QuestionType.Rating:
      numOfOptions = 5
      numOfSelectableOptions = 1
      break
  }

  const values = {
    type,
    categories,
    text,
    canBeReanswered,
    numOfOptions,
    numOfSelectableOptions,
    rangeOfSelectableOptions,
    options: {},
  } as CreateQuestionFormValues

  const fillWithNumbers = type === QuestionType.Rating

  times(MAX_NUM_OF_QUESTION_OPTIONS, i => {
    values.options[i + 1] =
      fillWithNumbers && i < values.numOfOptions ? String(i + 1) : ''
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

export const getBrowseQuestionsFormConfig = (t: TFunction) => [
  {
    filter: Filter.NotAnswered,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.NotAnswered
    ],
    icon: APP_ICONS.notAnswered,
  },
  {
    filter: Filter.Answered,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Answered
    ],
    icon: APP_ICONS.answered,
  },
  {
    filter: Filter.Created,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Created
    ],
    icon: APP_ICONS.created,
  },
  {
    filter: Filter.Followed,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Followed
    ],
    icon: APP_ICONS.followed,
  },
  {
    filter: Filter.Terminated,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Terminated
    ],
    icon: APP_ICONS.terminate,
  },
  {
    filter: Filter.All,
    label: '',
    icon: null,
  },
]
