import { IQuestion } from 'shared/utils/index'
import { TQuestionStatsData } from 'utils/index'

// TODO
export const getStatsData = (inputData: IQuestion, totalVotesNum: number): TQuestionStatsData =>
  null
// inputData.answers.map((item, i) => {
//   const percentage = Number(((item.votesInfo.length / totalVotesNum) * 100).toFixed(1))
//   return {
//     no: Number(i + 1),
//     votes: item.votesInfo.length,
//     percentage,
//     chart: {
//       x: String(i + 1),
//       y: item.votesInfo.length + 'x',
//       label: percentage + '%',
//     },
//   }
// })
