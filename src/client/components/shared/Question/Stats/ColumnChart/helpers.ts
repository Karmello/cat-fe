import { IQuestion } from 'shared/utils/index'
import { TQuestionStatsData } from 'utils/index'

export const getStatsData = (inputData: IQuestion, totalVotesNum: number): TQuestionStatsData =>
  inputData.answers.map((item, i) => {
    const percentage = Number(((item.votesInfo.length / totalVotesNum) * 100).toFixed(1))
    return {
      no: Number(i + 1),
      votes: item.votesInfo.length,
      percentage,
      chart: {
        x: String(i + 1),
        y: item.votesInfo.length + 'x',
        label: percentage + '%',
      },
    }
  })

export const getColumnsLabels = (filteredData: TQuestionStatsData) => ({
  x: filteredData.map(item => item.chart.x),
  y: filteredData.sort((a, b) => Number(a.votes) - Number(b.votes)).map(item => item.chart.y),
})
