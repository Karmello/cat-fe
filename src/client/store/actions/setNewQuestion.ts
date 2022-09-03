import { ActionName } from 'client/utils'
import { IQuestion } from 'atw-shared/utils'

export default (data: IQuestion) => ({
  type: ActionName.SetNewQuestion,
  payload: data,
})
