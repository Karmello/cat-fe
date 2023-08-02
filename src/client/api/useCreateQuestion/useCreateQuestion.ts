import { useMutation } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import values from 'lodash/values'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, AppMsg } from 'atw-shared/utils'
import { useLocalStorage, useAppRequest, useSnackBar } from 'client/hooks'
import { CreateQuestionFormValues, State } from 'client/utils'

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
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { getLocalAuthUser } = useLocalStorage()
  const { API_PATH } = useSelector((state: State) => state.environment)

  const url = API_PATH + ApiUrlPath.Question

  const createQuestion = async (formValues: CreateQuestionFormValues) => {
    const token = getLocalAuthUser().token
    const { categories, text, answers, numOfVotes, exactNumOfVotes } = formValues

    const abortController = getAbortController(25)

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify({
        categories,
        text,
        answers: values(answers).filter(answer => answer),
        numOfVotes: exactNumOfVotes
          ? { exact: numOfVotes.exact }
          : { range: { min: numOfVotes.min, max: numOfVotes.max } },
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
