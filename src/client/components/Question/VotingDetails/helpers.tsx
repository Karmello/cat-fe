import { IQuestion } from 'atw-shared/utils'
import { QuestionStatsData } from 'client/utils'

export const getColumnsLabels = (filteredData: QuestionStatsData) => {
  const labels = {
    x: filteredData.sort((a, b) => Number(a.no) - Number(b.no)).map(item => item.chart.x),
    y: filteredData
      .sort((a, b) => Number(a.votes) - Number(b.votes))
      .map(item => item.chart.y),
  }
  return labels
}

export const getVotesData = (question: IQuestion) => {
  return question.options.map((value: string, index: number) => {
    return {
      numOfVotes: question.answeredStats?.all[index],
      didAuthUserVote: question.answeredStats?.byRequestor.includes(index),
    }
  })
}

export const getStatsData = (
  votesData: { numOfVotes: number; didAuthUserVote: boolean }[],
  totalVotesNum: number
): QuestionStatsData => {
  return votesData
    .map((item, i) => {
      const percentage = Number(((item.numOfVotes / totalVotesNum) * 100).toFixed(1))
      return {
        no: Number(i + 1),
        votes: item.numOfVotes,
        percentage,
        chart: {
          x: String(i + 1),
          y: item.numOfVotes + 'x',
        },
      }
    })
    .sort((a, b) => Number(b.votes) - Number(a.votes))
}
