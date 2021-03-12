import { IQuestion } from 'shared/utils/index'

export default (data: IQuestion) => data.answers.some(a => a.votesInfo.didVote)
