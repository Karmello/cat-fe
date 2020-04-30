import times from 'lodash/times'

import { TQuestionModel } from 'utils/index'

export const getTotalVotesNum = (inputData: TQuestionModel) => {
  let totalVotes = 0
  inputData.answers.forEach(item => {
    totalVotes += item.votes.length
  })
  return totalVotes
}

export const transformData = (inputData: TQuestionModel, totalVotesNum: number) => {
  const data = inputData.answers.map((item, i) => {
    if (item.votes.length > 0) {
      return {
        x: String(i + 1),
        y: String(item.votes.length),
        label: Number(((item.votes.length / totalVotesNum) * 100).toFixed(1)) + '%',
      }
    } else return null
  })

  return data.filter(item => item)
}

export const getColumnsLabels = transformedData => ({
  x: times(transformedData.length, i => String(i + 1)),
  y: transformedData
    .map(item => item.y)
    .sort((a, b) => Number(a) - Number(b))
    .map(item => String(item)),
})
