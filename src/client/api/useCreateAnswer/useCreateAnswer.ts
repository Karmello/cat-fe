import { useMutation } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import values from 'lodash/values'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, AppMsg, IAnswer } from 'atw-shared/utils'
import { useLocalStorage, useAppRequest, useSnackBar } from 'client/hooks'
import { QuestionSubmitFormValues, State } from 'client/utils'

type TData = {
  answer: IAnswer
}

type TError = {
  msg: AppMsg
}

type TVariables = {
  question: IQuestion
  formValues: QuestionSubmitFormValues
}

type Args = {
  onError: (err: TError) => void
}

export default ({ onError }: Args) => {
  const { displayRequestTimeoutError } = useSnackBar()
  const { getAbortController, fetch } = useAppRequest(displayRequestTimeoutError)
  const { getLocalAuthUser } = useLocalStorage()
  const { API_PATH } = useSelector((state: State) => state.environment)

  const url = API_PATH + ApiUrlPath.Answer

  const createAnswer = async ({ question, formValues }: TVariables) => {
    const token = getLocalAuthUser().token

    const selectedIndexes = []
    values(formValues.votes).forEach((selected, i) => selected && selectedIndexes.push(i))

    const abortController = getAbortController(25)

    const res = await fetch(
      url + '?' + new URLSearchParams({ questionId: String(question._id) }),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
        body: JSON.stringify(selectedIndexes),
        signal: abortController.signal,
      }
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

  return useMutation<TData, TError, TVariables>(createAnswer, {
    onError,
  })
}
