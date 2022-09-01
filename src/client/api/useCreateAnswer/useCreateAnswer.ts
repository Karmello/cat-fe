import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useSnackBar } from 'client/hooks'
import { QuestionSubmitFormValues } from 'client/utils'
import { getAbortController } from 'client/helpers/http'

type CreateAnswerData = {
  count: number
  data: IQuestion[]
}

type Args = {
  formValues: QuestionSubmitFormValues
}

export default (question: IQuestion) => {
  const { displaySomethingWentWrongError } = useSnackBar()
  const { API_PATH } = getStore().getState().environment

  const url = API_PATH + ApiUrlPath.Answer

  const createAnswer = async ({ formValues }: Args): Promise<CreateAnswerData> => {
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
      const body = (await res.json()) as CreateAnswerData
      return body
    } else if (res.status === 400) {
      const err = await res.json()
      return Promise.reject(err)
    } else {
      displaySomethingWentWrongError()
      return Promise.reject()
    }
  }

  return useMutation(createAnswer)
}
