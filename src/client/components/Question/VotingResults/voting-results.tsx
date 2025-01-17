import { IQuestion } from 'cat-shared/utils'
import { AppDivider, AppGroup, AppIcon } from 'client/ui-building-blocks'

import AnswersListItem from '../AnswersListItem/answers-list-item'

type Props = {
  question: IQuestion
}

const VotingResults = ({ question }: Props) => {
  const totalVotesNum = question.options.reduce(
    (acc, current, i) => (acc += question.answeredStats?.all[i]),
    0
  )

  const statsData = question.options.map((option, i) => {
    const numOfVotes = question.answeredStats?.all[i]
    const percentage = Number(((numOfVotes / totalVotesNum) * 100).toFixed(1))

    return {
      no: Number(i + 1),
      votes: numOfVotes,
      percentage,
      didAuthUserVote: question.answeredStats?.byRequestor.includes(i),
    }
  })

  const fullyCorrect =
    question.correctOptions.sort((a, b) => a - b).toString() ===
    question.answeredStats.byRequestor.sort((a, b) => a - b).toString()

  return (
    <>
      {statsData
        .sort((a, b) => b.votes - a.votes)
        .map((item, i) => {
          const votesCount = item.votes > 0 ? `${item.votes}x` : '-'

          return (
            <AnswersListItem
              key={i}
              last={i === statsData.length - 1}
              marked={i < statsData.length && item.didAuthUserVote}
              correct={question.correctOptions.includes(item.no - 1)}
              content={question.options[item.no - 1]}
              count={{
                item: votesCount,
                percentage: statsData[i].percentage,
                total: (totalVotesNum || 0) + 'x',
              }}
            />
          )
        })}
      <AppDivider />
      <AppGroup position="center">
        {fullyCorrect ? (
          <AppIcon name="THUMBS_UP" variant="success" size="xlarge" />
        ) : null}
        {!fullyCorrect ? (
          <AppIcon name="THUMBS_DOWN" variant="error" size="xlarge" />
        ) : null}
      </AppGroup>
    </>
  )
}

export default VotingResults
