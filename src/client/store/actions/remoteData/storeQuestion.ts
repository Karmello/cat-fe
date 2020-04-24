import { ActionName, T_QuestionModel } from 'utils/index'

export default (data: T_QuestionModel) => ({
  type: ActionName.StoreQuestion,
  payload: data,
})
