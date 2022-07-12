import { IQuestion, ApiUrlPath, AccountStatus } from 'shared/utils/index'
import { ModalName, TAnswerQuestionFormValues } from 'utils/index'
import { getStore } from 'client/store/index'
import { toggleModal, storeQuestionData } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default async (inputData: IQuestion, formValues: TAnswerQuestionFormValues): Promise<unknown> => {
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
