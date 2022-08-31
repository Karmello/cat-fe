import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage, useSnackBar } from 'client/hooks'
import { CreateQuestionFormValues } from 'client/utils'
import { getAbortController } from 'client/helpers/http'

export default () => {
  const { displaySomethingWentWrongError } = useSnackBar()
  const { environment } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.Question

  const createQuestion = async (
    formValues: CreateQuestionFormValues
  ): Promise<IQuestion> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 200))

    const abortController = getAbortController(25)

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify(formValues),
      signal: abortController.signal,
    })

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as IQuestion
      return body
    } else if (res.status === 400) {
      const err = await res.json()
      return Promise.reject(err)
    } else {
      displaySomethingWentWrongError()
      return Promise.reject()
    }
  }

  return useMutation(createQuestion)
}
