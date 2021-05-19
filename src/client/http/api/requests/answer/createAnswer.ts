import { IQuestion, ApiUrlPath, Filter } from 'shared/utils/index'
import { PageKey, FormName, ModalName, TAnswerQuestionFormValues } from 'utils/index'
import { getStore } from 'client/store/index'
import { toggleModal, storeUpdatedQuestion, storeNewQuestionData } from 'client/store/actions/index'
import { api } from 'client/http/index'
import { submitBrowseQuestionsForm } from 'client/helpers/index'

export default async (
  inputData: IQuestion,
  formValues: TAnswerQuestionFormValues
): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, app, form, remoteData } = getState()
  const selectedIndexes = []

  // checking if logged in
  if (!remoteData.user || !remoteData.user.active) {
    return dispatch(toggleModal(ModalName.NoAccessModal, true))
  }

  // updating data being sent
  if (inputData.options.multipleChoice) {
    formValues.answers.forEach((answer, i) => answer.selected && selectedIndexes.push(i))
  } else {
    selectedIndexes.push(Number(formValues.answer))
  }

  await api
    .post(environment.API_PATH + ApiUrlPath.CreateAnswer, selectedIndexes, {
      params: {
        questionId: inputData._id,
      },
    })
    .then(res => {
      // storing updated data
      if (app.currentPageKey === PageKey.CreateQuestionPage) {
        dispatch(storeNewQuestionData(res.data))
      } else {
        inputData.answersCollection.push(res.data)
        dispatch(storeUpdatedQuestion(inputData))
      }

      // refreshing list
      if (
        app.currentPageKey === PageKey.BrowseQuestionsPage &&
        form[FormName.BrowseQuestionsForm].filter === Filter.NotAnswered
      ) {
        submitBrowseQuestionsForm()
      }
    })
}
