import { IQuestion, ApiUrlPath } from 'shared/utils/index'
import { TAnswerQuestionFormValues, PageKey } from 'utils/index'
import { getStore } from 'client/store/index'
import { storeUpdatedQuestion, storeNewQuestionData } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default (inputData: IQuestion, formValues: TAnswerQuestionFormValues): Promise<any> =>
  new Promise(async (resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { environment, app } = getState()
    const selectedIndexes = []

    // updating data being sent
    if (inputData.options.multipleChoice) {
      formValues.answers.forEach((answer, i) => answer.selected && selectedIndexes.push(i))
    } else {
      selectedIndexes.push(Number(formValues.answer))
    }

    await api
      .put(environment.API_PATH + ApiUrlPath.Answer, selectedIndexes, {
        params: {
          questionId: inputData._id,
        },
      })
      .then(
        res => {
          // storing updated data
          if (app.currentPageKey === PageKey.CreateQuestionPage) {
            dispatch(storeNewQuestionData(res.data.data[0]))
          } else {
            dispatch(storeUpdatedQuestion(res.data.data[0], app.currentPageKey))
          }

          resolve(res)
        },
        err => reject(err)
      )
  })
