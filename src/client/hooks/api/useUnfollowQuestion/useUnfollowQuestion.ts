import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

type Args = {
  questionId: string
  onSuccess: () => void
}

export default ({ questionId, onSuccess }: Args) => {
  const { environment } = getStore().getState()
  const url = environment.API_PATH + ApiUrlPath.Follow

  const unfollowQuestion = async (): Promise<unknown> => {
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
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      }
    )

    if (res.ok) {
      return Promise.resolve()
    } else {
      return Promise.reject()
    }
  }

  return useMutation<unknown>(unfollowQuestion, {
    onSuccess,
  })
}
