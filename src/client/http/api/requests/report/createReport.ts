import { ApiUrlPath, ReportReason, IQuestion } from 'shared/utils/index'
import { getStore } from 'client/store/index'
import { api } from 'client/http/index'

export default (question: IQuestion, reportReason: ReportReason): Promise<unknown> =>
  new Promise(async (resolve, reject) => {
    //
    const { getState } = getStore()
    const { environment } = getState()

    await api
      .post(environment.API_PATH + ApiUrlPath.Report, undefined, {
        params: { questionId: question._id, reportReason },
      })
      .then(
        res => resolve(res),
        err => reject(err)
      )
  })
