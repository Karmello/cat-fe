import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IFollow } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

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

    const res = await fetch(
      url +
        '?' +
        new URLSearchParams({
          _id: String(questionId),
        }),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      }
    )

    const body = (await res.json()) as IFollow

    if (res.ok) {
      return body
    } else {
      return Promise.reject(body)
    }
  }

  return useMutation<IFollow>(followQuestion, {
    onSuccess,
  })
}
