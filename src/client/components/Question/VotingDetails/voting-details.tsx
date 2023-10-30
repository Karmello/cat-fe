import { useEffect } from 'react'

import { IQuestion, QuestionType } from 'atw-shared/utils'

import { getStatsData, getVotesData } from './helpers'
import AnswersListItem from '../AnswersListItem/answers-list-item'

type Props = {
  question: IQuestion
}

const VotingDetails = ({ question }: Props) => {
  useEffect(() => {
    document.getElementById('columnChartContainer')?.scrollTo(0, 0)
  }, [question?._id])

  const votesData = getVotesData(question)
  const totalVotesNum = votesData.reduce((acc, current) => (acc += current.numOfVotes), 0)
  const statsData = getStatsData(votesData, totalVotesNum)
  const columnChartData = statsData.filter(item => item.votes > 0)

  const average =
    question.type === QuestionType.Rating
      ? (
          columnChartData.reduce(
            (acc, current) => (acc += current.no * current.votes),
            0
          ) / totalVotesNum
        )
          .toFixed(1)
          .toString()
      : ''

  return (
    <>
      {question?.options.map((text, i) => {
        const votesCount = statsData[i]
          ? statsData[i].votes > 0
            ? `${statsData[i].votes}x`
            : '-'
          : `${totalVotesNum}x`

        return (
          <AnswersListItem
            key={i}
            index={i}
            ranking={question.type === QuestionType.Rating}
            last={i === question.options.length - 1}
            marked={
              i < question.options.length && votesData[i] && votesData[i].didAuthUserVote
            }
            content={text}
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

export default VotingDetails
