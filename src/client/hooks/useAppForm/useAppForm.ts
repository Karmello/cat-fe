import times from 'lodash/times'

import { IQuestion, MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'atw-shared/utils'
import { CreateQuestionFormValues, QuestionSubmitFormValues } from 'client/utils'

const useAppForm = () => {
  const getCreateQuestionInitialValues = (): CreateQuestionFormValues => {
    const values = {
      text: '',
      answers: undefined,
      options: {
        multipleChoice: false,
        maxSelectable: 1,
      },
      answersCount: MIN_NUM_OF_ANSWERS,
    }

    values.answers = {}

    times(MAX_NUM_OF_ANSWERS, i => {
      values.answers[i + 1] = ''
    })

    return values
  }

  const getSubmitQuestionInitialValues = (
    question?: IQuestion
  ): QuestionSubmitFormValues => {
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

  return {
    getCreateQuestionInitialValues,
    getSubmitQuestionInitialValues,
  }
}

export default useAppForm
