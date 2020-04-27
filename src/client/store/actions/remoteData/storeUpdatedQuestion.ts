import { ActionName, TQuestionModel } from 'utils/index'

export default (data: TQuestionModel) => ({
  type: ActionName.StoreUpdatedQuestion,
  payload: data,
})
