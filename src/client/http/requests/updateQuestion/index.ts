import axios from 'client/http'
import { ApiUrlPath, MIN_LOAD_TIME, TExistingQuestionFormValues, TQuestionModel } from 'utils/index'

export default async (
  inputData: TQuestionModel,
  formValues: TExistingQuestionFormValues
): Promise<any> => {
  //
  const selectedIndexes = []

  if (inputData.options.multipleChoice) {
    formValues.answers.forEach((answer, i) => answer.selected && selectedIndexes.push(i))
  } else {
    selectedIndexes.push(Number(formValues.answer))
  }

  const res = await Promise.all([
    axios.put(ApiUrlPath.UpdateQuestion, selectedIndexes, {
      params: {
        userId: '123412341234123412341234',
        questionId: inputData._id,
      },
    }),
    new Promise(resolve => setTimeout(resolve, MIN_LOAD_TIME)),
  ])

  return res[0]
}
