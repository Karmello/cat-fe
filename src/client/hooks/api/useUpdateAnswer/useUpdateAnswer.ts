import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { QuestionSubmitFormValues } from 'client/utils'

type UpdateAnswerData = {
  count: number
  data: IQuestion[]
}

type Args = {
  formValues: QuestionSubmitFormValues
}

export default (question: IQuestion) => {
  const { API_PATH } = getStore().getState().environment

  const url = API_PATH + ApiUrlPath.Answer

  const updateAnswer = async ({ formValues }: Args): Promise<UpdateAnswerData> => {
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

    const res = await fetch(
      url + '?' + new URLSearchParams({ questionId: String(question._id) }),
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
        body: JSON.stringify(selectedIndexes),
      }
    )

    const body = (await res.json()) as UpdateAnswerData

    if (res.ok) {
      return body
    } else {
      return Promise.reject(body)
    }
  }

  return useMutation(updateAnswer)
}
