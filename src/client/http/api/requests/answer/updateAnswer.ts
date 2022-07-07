import { IQuestion, ApiUrlPath } from 'shared/utils/index'
import { TAnswerQuestionFormValues } from 'utils/index'
import { getStore } from 'client/store/index'
import { storeQuestionData } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default (inputData: IQuestion, formValues: TAnswerQuestionFormValues): Promise<unknown> =>
  new Promise(async (resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { environment } = getState()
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
          dispatch(storeQuestionData(res.data.data[0]))
          resolve(res)
        },
        err => reject(err)
      )
  })
