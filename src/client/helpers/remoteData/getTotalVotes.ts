import { IQuestion } from 'shared/utils/index'

export default (data: IQuestion) =>
  data.answers.reduce((acc, current) => (acc += current.votesInfo.length), 0)
