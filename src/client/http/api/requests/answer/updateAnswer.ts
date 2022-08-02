import { IQuestion, ApiUrlPath } from 'atw-shared/utils'
import { QuestionSubmitFormValues } from 'client/utils'
import { getStore } from 'client/store'
import { storeQuestionData } from 'client/store/actions'
import { api } from 'client/http'

export default (
  inputData: IQuestion,
  formValues: QuestionSubmitFormValues
): Promise<unknown> =>
  new Promise((resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { environment } = getState()
    const selectedIndexes = []

    // updating data being sent
    if (inputData.options.multipleChoice) {
      formValues.answers.forEach(
        (answer, i) => answer.selected && selectedIndexes.push(i)
      )
    } else {
      selectedIndexes.push(Number(formValues.answer))
    }

    api
      .put(environment.API_PATH + ApiUrlPath.Answer, selectedIndexes, {
        params: {
          questionId: inputData._id,
        },
      })
      .then(
        res => {
          dispatch(storeQuestionData(res.data.data[0]))
          resolve(res)
        },
        err => reject(err)
      )
  })
