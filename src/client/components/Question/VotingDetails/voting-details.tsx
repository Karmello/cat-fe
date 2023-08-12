import { useEffect } from 'react'
import { Header, Divider, Segment } from 'semantic-ui-react'
import { isEmpty } from 'lodash'

import { useQuestionContext } from 'client/hooks'

import ColumnChart from './ColumnChart/column-chart'
import { getStatsData, getVotesData, NoSwipeable } from './helpers'
import { SIZE_CONFIG } from './constants'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './voting-details.module.scss'

const VotingDetails = () => {
  const { currentQuestion, isInReanswerMode } = useQuestionContext()

  useEffect(() => {
    document.getElementById('columnChartContainer')?.scrollTo(0, 0)
  }, [currentQuestion._id])

  const votesData = getVotesData(currentQuestion)
  const totalVotesNum = votesData.reduce((acc, current) => (acc += current.numOfVotes), 0)
  const statsData = getStatsData(votesData, totalVotesNum)
  const columnChartData = statsData.filter(item => item.votes > 0)

  if (
    !currentQuestion?.answeredStats ||
    isEmpty(currentQuestion?.answeredStats) ||
    isInReanswerMode
  ) {
    return null
  }

  return (
    <div className={styles.stats}>
      <div className={styles.tableContainer}>
        <Segment id="question-stats-list" basic>
          {[...currentQuestion.options, ''].map((text, i) => {
            const votesCount = statsData[i]
              ? statsData[i].votes > 0
                ? `${statsData[i].votes}x`
                : '-'
              : `${totalVotesNum}x`

            return (
              <div key={i}>
                <div className={styles.row}>
                  <div>
                    <div className={styles.noCell}>
                      {i < currentQuestion.options.length && (
                        <Header size="small" className={globalStyles.text}>
                          {i + 1}.
                        </Header>
                      )}
                    </div>
                    <div className={styles.textCell}>
                      <Header
                        size="small"
                        className={
                          i < currentQuestion.options.length &&
                          votesData[i] &&
                          votesData[i].didAuthUserVote
                            ? styles.textMarked
                            : globalStyles.text
                        }
                      >
                        {text}
                      </Header>
                    </div>
                  </div>
                  <div>
                    <div
                      className={styles.votesCountCell}
                      style={{
                        borderLeft:
                          votesCount && i < currentQuestion.options.length
                            ? '1px solid var(--border)'
                            : 'none',
                      }}
                    >
                      <Header size="small" className={globalStyles.text}>
                        {votesCount}
                      </Header>
                    </div>
                  </div>
                </div>
                <Divider hidden className={styles.divider} />
                {i === currentQuestion.options.length - 1 && (
                  <Divider section className={styles.lastDivider} />
                )}
              </div>
            )
          })}
        </Segment>
      </div>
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
