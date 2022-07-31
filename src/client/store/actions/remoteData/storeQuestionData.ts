import { IQuestion } from 'atw-shared'
import { ActionName } from 'utils'

export default (data: IQuestion) => ({
  type: ActionName.StoreQuestionData,
  payload: data,
})
