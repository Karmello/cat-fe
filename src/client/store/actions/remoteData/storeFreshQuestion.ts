import { ActionName, TQuestionModel } from 'utils/index'

export default (data: TQuestionModel) => ({
  type: ActionName.storeFreshQuestion,
  payload: data,
})
