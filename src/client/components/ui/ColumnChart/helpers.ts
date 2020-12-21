import times from 'lodash/times'

import { IQuestion } from 'shared/utils/index'
import dict from 'dictionary/index'

export const transformData = (inputData: IQuestion, totalVotesNum: number) => {
  const data = inputData.answers.map((item, i) => {
    if (item.votesInfo.length > 0) {
      return {
        x: dict.modals.question.header.title.questionNo(i),
        y: String(item.votesInfo.length) + 'x',
        label: Number(((item.votesInfo.length / totalVotesNum) * 100).toFixed(1)) + '%',
      }
    } else return null
  })

  return data.filter(item => item)
}

export const getColumnsLabels = transformedData => ({
  x: times(transformedData.length, i => dict.modals.question.header.title.questionNo(i)),
  y: transformedData
    .map(item => item.y.substring(0, item.y.length - 1))
    .sort((a, b) => Number(a) - Number(b))
    .map(item => String(item) + 'x'),
})
