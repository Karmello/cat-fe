import { ActionName, TQuestionModel } from 'utils/index'

export default (data: Array<TQuestionModel>) => ({
  type: ActionName.StoreQuestions,
  payload: data,
})
