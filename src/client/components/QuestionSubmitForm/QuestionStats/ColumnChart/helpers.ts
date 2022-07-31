import { TQuestionStatsData } from 'client/utils'

export const getColumnsLabels = (filteredData: TQuestionStatsData) => ({
  x: filteredData.map(item => item.chart.x),
  y: filteredData.sort((a, b) => Number(a.votes) - Number(b.votes)).map(item => item.chart.y),
})
