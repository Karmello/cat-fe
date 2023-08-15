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

type Args = {
  onSuccess: (data: TData) => void
  onError: (err: TError) => void
}

export default ({ onSuccess, onError }: Args) => {
  const createQuestion = async (formValues: CreateQuestionFormValues) => {
    const token = getLocalAuthUser().token
    const {
      categories,
      text,
      options,
      numOfSelectableOptions,
      exactNumOfSelectableOptions,
    } = formValues

    const abortController = getAbortController(25)

    const res = await fetch(ApiUrlPath.CreateQuestion, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify({
        categories,
        text,
        options: values(options).filter(o => o),
        selectableOptions: exactNumOfSelectableOptions
          ? { exact: numOfSelectableOptions.exact }
          : {
              range: { min: numOfSelectableOptions.min, max: numOfSelectableOptions.max },
            },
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

  return useMutation<TData, TError, TVariables>(createQuestion, {
    onSuccess,
    onError,
  })
}
