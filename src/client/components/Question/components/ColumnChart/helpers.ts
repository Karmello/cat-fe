import times from 'lodash/times'

import { IQuestion } from 'shared/utils/index'
import dict from './../../dictionary'

export const getTotalVotesNum = (inputData: IQuestion) => {
  let totalVotes = 0
  inputData.answers.forEach(item => {
    totalVotes += item.votesInfo.length
  })
  return totalVotes
}

export const transformData = (inputData: IQuestion, totalVotesNum: number) => {
  const data = inputData.answers.map((item, i) => {
    if (item.votesInfo.length > 0) {
      return {
        x: dict.stats.getAnswerLabel(i),
        y: String(item.votesInfo.length),
        label: Number(((item.votesInfo.length / totalVotesNum) * 100).toFixed(1)) + '%',
      }
    } else return null
  })

  return data.filter(item => item)
}

export const getColumnsLabels = transformedData => ({
  x: times(transformedData.length, i => dict.stats.getAnswerLabel(i)),
  y: transformedData
    .map(item => item.y)
    .sort((a, b) => Number(a) - Number(b))
    .map(item => String(item)),
})
