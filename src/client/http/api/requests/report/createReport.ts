import { ApiUrlPath, ReportReason, IQuestion } from 'atw-shared/utils'
import { getStore } from 'client/store'
import { api } from 'client/http'

export default (question: IQuestion, reportReason: ReportReason): Promise<unknown> =>
  new Promise((resolve, reject) => {
    //
    const { getState } = getStore()
    const { environment } = getState()

    api
      .post(environment.API_PATH + ApiUrlPath.Report, undefined, {
        params: { questionId: question._id, reportReason },
      })
      .then(
        res => resolve(res),
        err => reject(err)
      )
  })
