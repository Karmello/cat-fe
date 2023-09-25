import { useMutation } from '@tanstack/react-query'
import values from 'lodash/values'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, AppMsg } from 'atw-shared/utils'
import { fetch, getAbortController, getLocalAuthUser } from 'client/services'
import { CreateQuestionFormValues } from 'client/utils'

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
      categories,
      text,
      options,
      multiChoice,
      exactNumOfSelectableOptions,
      numOfSelectableOptions,
      rangeOfSelectableOptions,
      canBeReanswered,
    } = formValues

    const [min, max] = rangeOfSelectableOptions

    const abortController = getAbortController(25)

    const res = await fetch(ApiUrlPath.CreateQuestion, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify({
        categories,
        text,
        options: values(options).filter(o => o),
        selectableOptions:
          !multiChoice || exactNumOfSelectableOptions
            ? { exact: !multiChoice ? 1 : numOfSelectableOptions }
            : { range: { min, max } },
        canBeReanswered,
      }),
      signal: abortController.signal,
    })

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
