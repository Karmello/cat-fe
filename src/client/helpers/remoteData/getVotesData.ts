import { IQuestion } from 'shared/utils/index'

export default (question: IQuestion) =>
  question.answers.map((value: string, index: number) => ({
    numOfVotes: question.voting.all[index],
    didAuthUserVote: question.voting.requestor.includes(index),
  }))
