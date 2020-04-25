import { ActionName, TQuestionModel } from 'utils/index'

export default (data: TQuestionModel) => ({
  type: ActionName.StoreQuestion,
  payload: data,
})
