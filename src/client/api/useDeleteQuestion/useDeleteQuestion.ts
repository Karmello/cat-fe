import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { getAbortController } from 'client/helpers/http'

export default (questionId: string) => {
  const { environment } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.Question

  const deleteQuestion = async (): Promise<boolean> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 200))

    const abortController = getAbortController(25)

    const res = await fetch(
      url +
        '?' +
        new URLSearchParams({
          _id: String(questionId),
        }),
      {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
        signal: abortController.signal,
      }
    )

    abortController.clear()

    if (res.ok) {
      return Promise.resolve(true)
    } else {
      return Promise.reject()
    }
  }

  return useMutation(deleteQuestion)
}
