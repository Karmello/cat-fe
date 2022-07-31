import { geStore } from 'client/store'
import { IQuestion, IAnswer } from 'atw-shared/utils'

export default (question: IQuestion): boolean => {
  //
  const state = geStore().getState()
  const user = state.api.user

  if (!user || !question['answersCollection']) return false
  return question['answersCollection'].some(
    (answer: IAnswer) => answer.answererId === user._id
  )
}
