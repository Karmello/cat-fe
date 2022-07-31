import { IQuestion, ApiUrlPath, AccountStatus } from 'atw-shared/utils'
import { ModalName, TQuestionSubmitFormValues } from 'client/utils'
import { getStore } from 'client/store'
import { toggleModal, storeQuestionData } from 'client/store/actions'
import { api } from 'client/http'

export default async (
  inputData: IQuestion,
  formValues: TQuestionSubmitFormValues
): Promise<unknown> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app } = getState()
  const selectedIndexes = []

  // account status check
  if (![AccountStatus.CONFIRMED, AccountStatus.PAID].includes(app.currentAccountStatus)) {
    dispatch(toggleModal(ModalName.NoAccessModal, true))
    return Promise.reject()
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
      dispatch(storeQuestionData(res.data.data[0]))
    })
}
