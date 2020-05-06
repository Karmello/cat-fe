import { IQuestion } from 'shared/utils/index'

export const getTotalVotes = (data: IQuestion) =>
  data.answers.reduce((acc, current) => (acc += current.votesInfo.length), 0)

export const didVote = (data: IQuestion) => data.answers.some(a => a.votesInfo.didVote)
