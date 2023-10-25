import { useEffect } from 'react'

import { IQuestion, QuestionType } from 'atw-shared/utils'
import { AppDivider } from 'client/ui-building-blocks'

import { getStatsData, getVotesData, NoSwipeable } from './helpers'
import { SIZE_CONFIG } from './constants'

import ColumnChart from './ColumnChart/column-chart'
import AnswersListItem from '../AnswersListItem/answers-list-item'

import styles from './voting-details.module.scss'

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
    <div className={styles.container}>
      <div className={styles.tableContainer}>
        <div id="question-stats-list">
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
                  i < question.options.length &&
                  votesData[i] &&
                  votesData[i].didAuthUserVote
                }
                content={text}
                count={{
                  item: votesCount,
                  total: (totalVotesNum || 0) + 'x',
                  average,
                }}
              />
            )
          })}
        </div>
      </div>
      <AppDivider />
      {columnChartData.length > 0 && (
        <div id="columnChartContainer" className={styles.columnChartContainer}>
          <div
            style={{
              width: SIZE_CONFIG[columnChartData.length - 1] + 'px',
            }}
          >
            <NoSwipeable>
              <ColumnChart data={columnChartData} totalVotes={totalVotesNum} />
            </NoSwipeable>
          </div>
        </div>
      )}
    </div>
  )
}

export default VotingDetails
