import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IFollow } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'
import { getAbortController } from 'client/helpers/http'

type Args = {
  questionId: string
  onSuccess: () => void
}

export default ({ questionId, onSuccess }: Args) => {
  const { environment } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.Follow

  const followQuestion = async (): Promise<IFollow> => {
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
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
        signal: abortController.signal,
      }
    )

    abortController.clear()

    if (res.ok) {
      const body = (await res.json()) as IFollow
      return Promise.resolve(body)
    } else {
      return Promise.reject()
    }
  }

  return useMutation<IFollow>(followQuestion, {
    onSuccess,
  })
}
