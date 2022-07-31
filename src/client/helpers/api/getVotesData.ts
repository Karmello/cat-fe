import { IQuestion } from 'atw-shared/utils'

export default (question: IQuestion) =>
  question.answers.map((value: string, index: number) => ({
    numOfVotes: question.voting.all[index],
    didAuthUserVote: question.voting.requestor.includes(index),
  }))
