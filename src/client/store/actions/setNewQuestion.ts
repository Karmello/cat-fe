import { ActionName } from 'client/utils'
import { IQuestion } from 'atw-shared/utils'

export default (question: IQuestion) => ({
  type: ActionName.SetNewQuestion,
  payload: {
    question,
  },
})
