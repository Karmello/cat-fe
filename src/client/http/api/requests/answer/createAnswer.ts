import { IQuestion, ApiUrlPath } from 'shared/utils/index'
import { PageKey, ModalName, TAnswerQuestionFormValues, AccountStatus } from 'utils/index'
import { getStore } from 'client/store/index'
import { toggleModal, storeUpdatedQuestion, storeNewQuestionData } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default async (
  inputData: IQuestion,
  formValues: TAnswerQuestionFormValues
): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app } = getState()
  const selectedIndexes = []

  // account status check
  if (![AccountStatus.CONFIRMED, AccountStatus.PAID].includes(app.currentAccountStatus)) {
    return dispatch(toggleModal(ModalName.NoAccessModal, true))
  }

  // updating data being sent
  if (inputData.options.multipleChoice) {
    formValues.answers.forEach((answer, i) => answer.selected && selectedIndexes.push(i))
  } else {
    selectedIndexes.push(Number(formValues.answer))
  }

  await api
    .post(environment.API_PATH + ApiUrlPath.Answer, selectedIndexes, {
      params: {
        questionId: inputData._id,
      },
    })
    .then(res => {
      // storing updated data
      if (app.currentPageKey === PageKey.CreateQuestionPage) {
        dispatch(storeNewQuestionData(res.data.data[0]))
      } else {
        dispatch(storeUpdatedQuestion(res.data.data[0], app.currentPageKey))
      }
    })
}
