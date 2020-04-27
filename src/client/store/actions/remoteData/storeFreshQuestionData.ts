import { ActionName, TQuestionModel } from 'utils/index'

export default (data: TQuestionModel) => ({
  type: ActionName.StoreFreshQuestionData,
  payload: data,
})
