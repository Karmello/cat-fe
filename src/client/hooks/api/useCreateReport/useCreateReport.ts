import { useMutation } from '@tanstack/react-query'

import { ApiUrlPath, X_AUTH_TOKEN, IReport, ReportReason } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { useLocalStorage } from 'client/hooks'

type Args = {
  questionId: string
  reportReason: ReportReason
}

export default () => {
  const { API_PATH } = getStore().getState().environment
  const url = API_PATH + ApiUrlPath.Report

  const createReport = async ({ questionId, reportReason }: Args): Promise<IReport> => {
    const { getItem } = useLocalStorage()
    const token = getItem(X_AUTH_TOKEN)

    await new Promise(resolve => setTimeout(resolve, 500))

    const res = await fetch(
      url +
        '?' +
        new URLSearchParams({
          questionId: String(questionId),
          reportReason: String(reportReason),
        }),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [X_AUTH_TOKEN]: token || '' },
      }
    )

    const body = (await res.json()) as IReport

    if (res.ok) {
      return body
    } else {
      return Promise.reject(body)
    }
  }

  return useMutation(createReport)
}
