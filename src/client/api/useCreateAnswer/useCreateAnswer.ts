import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion, AppMsg } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { QuestionSubmitFormValues } from 'client/utils'
import { getAbortController } from 'client/helpers/http'

type TData = {
  count: number
  data: IQuestion[]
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
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.Answer

  const createAnswer = async ({ question, formValues }: TVariables) => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)
    const selectedIndexes = []

    if (question.options.multipleChoice) {
      formValues.answers.forEach(
        (answer, i) => answer.selected && selectedIndexes.push(i)
      )
    } else {
      selectedIndexes.push(Number(formValues.answer))
    }

    await new Promise(resolve => setTimeout(resolve, 500))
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
