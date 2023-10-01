import { useMutation } from '@tanstack/react-query'
import values from 'lodash/values'

import {
  ApiUrlPath,
  X_AUTH_TOKEN,
  IQuestion,
  AppMsg,
  QuestionType,
} from 'atw-shared/utils'

import { fetch, getAbortController, getLocalAuthUser } from 'client/services'
import { CreateQuestionFormValues, MIN_REQ_TIME_MS } from 'client/utils'

type TData = {
  question: IQuestion
  msg: AppMsg
}

type TError = {
  msg: AppMsg
}

type TVariables = CreateQuestionFormValues

export default () => {
  const createQuestion = async (formValues: CreateQuestionFormValues) => {
    const token = getLocalAuthUser().token
    const {
      type,
      categories,
      text,
      options,
      numOfSelectableOptions,
      rangeOfSelectableOptions,
      canBeReanswered,
    } = formValues

    const [min, max] = rangeOfSelectableOptions

    const abortController = getAbortController(25)

    const res = await fetch(
      ApiUrlPath.CreateQuestion,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
        body: JSON.stringify({
          type,
          categories,
          text,
          options: values(options).filter(o => o),
          selectableOptions:
            type === QuestionType.MultiChoiceRange
              ? { range: { min, max } }
              : { exact: numOfSelectableOptions },
          canBeReanswered,
        }),
        signal: abortController.signal,
      },
      MIN_REQ_TIME_MS * 2
    )

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as TData
      return Promise.resolve(body)
    } else {
      const err = (await res.json()) as TError
      return Promise.reject(err)
    }
  }

  return useMutation<TData, TError, TVariables>(createQuestion)
}
