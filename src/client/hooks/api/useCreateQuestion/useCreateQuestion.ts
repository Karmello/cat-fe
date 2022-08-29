import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IQuestion } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { CreateQuestionFormValues } from 'client/utils'

export default () => {
  const { environment } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.Question

  const createQuestion = async (
    formValues: CreateQuestionFormValues
  ): Promise<IQuestion> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 200))

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      body: JSON.stringify(formValues),
    })

    const body = (await res.json()) as IQuestion

    if (res.ok) {
      return body
    } else {
      return Promise.reject(body)
    }
  }

  return useMutation(createQuestion)
}
