import { IQuestion } from 'shared/utils/index'
import { getStore } from 'client/store/index'

export default (question: IQuestion) => {
  //
  const state = getStore().getState()
  const user = state.remoteData.user

  return question.answers.map((value: string, index: number) => {
    //
    const filtered = question.answersCollection.filter(item => item.selectedIndexes.includes(index))

    return {
      numOfVotes: filtered.length,
      didAuthUserVote: user
        ? filtered.some(item => item.answererId.toString() === user._id.toString())
        : false,
    }
  })
}
