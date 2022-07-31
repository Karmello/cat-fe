import { TQuestionStatsData } from 'client/utils'

export const getStatsData = (
  votesData: { numOfVotes: number; didAuthUserVote: boolean }[],
  totalVotesNum: number
): TQuestionStatsData =>
  votesData.map((item, i) => {
    const percentage = Number(((item.numOfVotes / totalVotesNum) * 100).toFixed(1))
    return {
      no: Number(i + 1),
      votes: item.numOfVotes,
      percentage,
      chart: {
        x: String(i + 1),
        y: item.numOfVotes + 'x',
        label: percentage + '%',
      },
    }
  })
