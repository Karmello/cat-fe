import { getStore } from 'client/store'
import { IQuestion, IAnswer } from 'atw-shared'

export default (question: IQuestion): boolean => {
  //
  const state = getStore().getState()
  const user = state.remoteData.user

  if (!user || !question['answersCollection']) return false
  return question['answersCollection'].some((answer: IAnswer) => answer.answererId === user._id)
}
