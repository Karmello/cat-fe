import { IQuestion, QuestionType } from 'atw-shared/utils'

import AnswersListItem from '../AnswersListItem/answers-list-item'

type Props = {
  question: IQuestion
}

const VotingResults = ({ question }: Props) => {
  const votesData = question.options.map((value: string, index: number) => {
    return {
      numOfVotes: question.answeredStats?.all[index],
      didAuthUserVote: question.answeredStats?.byRequestor.includes(index),
    }
  })

  const totalVotesNum = votesData.reduce((acc, current) => (acc += current.numOfVotes), 0)

  const statsData = votesData.map((item, i) => {
    const percentage = Number(((item.numOfVotes / totalVotesNum) * 100).toFixed(1))
    return {
      no: Number(i + 1),
      votes: item.numOfVotes,
      percentage,
    }
  })

  const average =
    question.type === QuestionType.Rating
      ? (
          statsData
            .filter(item => item.votes > 0)
            .reduce((acc, current) => (acc += current.no * current.votes), 0) /
          totalVotesNum
        )
          .toFixed(1)
          .toString()
      : ''

  return (
    <>
      {statsData
        .sort((a, b) => b.votes - a.votes)
        .map((item, i) => {
          const votesCount = item.votes > 0 ? `${item.votes}x` : '-'

          return (
            <AnswersListItem
              key={i}
              index={i}
              rating={question.type === QuestionType.Rating}
              last={i === question.options.length - 1}
              marked={
                i < question.options.length &&
                votesData[i] &&
                votesData[i].didAuthUserVote
              }
              content={question.options[item.no - 1]}
              count={{
                item: votesCount,
                percentage: statsData[i].percentage,
                total: (totalVotesNum || 0) + 'x',
                average,
              }}
            />
          )
        })}
    </>
  )
}

export default VotingResults
