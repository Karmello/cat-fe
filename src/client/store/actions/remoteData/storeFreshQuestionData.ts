import { IQuestion } from 'shared/utils/index'
import { ActionName } from 'utils/index'

export default (data: IQuestion) => ({
  type: ActionName.StoreFreshQuestionData,
  payload: data,
})
