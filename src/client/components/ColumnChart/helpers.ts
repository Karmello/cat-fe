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
