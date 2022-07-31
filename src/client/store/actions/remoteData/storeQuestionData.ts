import { IQuestion } from 'shared/utils'
import { ActionName } from 'utils'

export default (data: IQuestion) => ({
  type: ActionName.StoreQuestionData,
  payload: data,
})
