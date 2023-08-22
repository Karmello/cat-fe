import { useEffect } from 'react'
import { Divider } from 'semantic-ui-react'

import { IQuestion } from 'atw-shared/utils'
import { useQuestionContext } from 'client/hooks'

import { getStatsData, getVotesData, NoSwipeable } from './helpers'
import { SIZE_CONFIG } from './constants'

import ColumnChart from './ColumnChart/column-chart'
import AnswersListItem from '../AnswersListItem/answers-list-item'

import styles from './voting-details.module.scss'

type Props = {
  question: IQuestion
}

const VotingDetails = ({ question }: Props) => {
  const { isMakingRequest } = useQuestionContext()

  useEffect(() => {
    document.getElementById('columnChartContainer')?.scrollTo(0, 0)
  }, [question._id])

  const votesData = getVotesData(question)
  const totalVotesNum = votesData.reduce((acc, current) => (acc += current.numOfVotes), 0)
  const statsData = getStatsData(votesData, totalVotesNum)
  const columnChartData = statsData.filter(item => item.votes > 0)

  return (
    <div className={styles.container}>
      <div className={styles.tableContainer}>
        <div id="question-stats-list">
          {question.options.map((text, i) => {
            const votesCount = statsData[i]
              ? statsData[i].votes > 0
                ? `${statsData[i].votes}x`
                : '-'
              : `${totalVotesNum}x`

            return (
              <AnswersListItem
                key={i}
                index={i}
                isLast={i === question.options.length - 1}
                middleCell={{
                  header: {
                    content: text,
                    marked:
                      i < question.options.length &&
                      votesData[i] &&
                      votesData[i].didAuthUserVote,
                  },
                }}
                rightCell={{
                  header: {
                    content: votesCount,
                    summaryContent: (totalVotesNum || 0) + 'x',
                  },
                }}
              />
            )
          })}
        </div>
      </div>
      <Divider hidden />
      {columnChartData.length > 0 && (
        <div id="columnChartContainer" className={styles.columnChartContainer}>
          <div
            style={{
              width: SIZE_CONFIG[columnChartData.length - 1] + 'px',
            }}
          >
            <NoSwipeable>
              {!isMakingRequest && (
                <ColumnChart data={columnChartData} totalVotes={totalVotesNum} />
              )}
            </NoSwipeable>
          </div>
        </div>
      )}
    </div>
  )
}

export default VotingDetails
