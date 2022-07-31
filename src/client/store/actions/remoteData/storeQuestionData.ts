import { IQuestion } from 'atw-shared/utils'
import { ActionName } from 'client/utils'

export default (data: IQuestion) => ({
  type: ActionName.StoreQuestionData,
  payload: data,
})
