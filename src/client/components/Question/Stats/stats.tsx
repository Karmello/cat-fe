import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Header, Divider, Icon, Segment, Popup } from 'semantic-ui-react'

import { IQuestion } from 'atw-shared/utils'
import { APP_ICONS } from 'client/utils'

import ColumnChart from './column-chart'
import { getStatsData, getVotesData, NoSwipeable } from './helpers'
import { SIZE_CONFIG } from './constants'

import styles from './styles.module.css'

type Props = {
  currentQuestion: IQuestion
}

const Stats = ({ currentQuestion }: Props) => {
  const { t } = useTranslation()

  useEffect(() => {
    document.getElementById('columnChartContainer').scrollTo(0, 0)
  }, [currentQuestion._id])

  const votesData = getVotesData(currentQuestion)
  const totalVotesNum = votesData.reduce((acc, current) => (acc += current.numOfVotes), 0)
  const statsData = getStatsData(votesData, totalVotesNum)
  const columnChartData = statsData.filter(item => item.votes > 0)

  return (
    <div className={styles.stats}>
      <div className={styles.tableContainer}>
        <Segment id="question-stats-list" basic>
          <Divider style={{ margin: '7px 0 8px 0' }} />
          {[...currentQuestion.answers, t('question.content.together')].map((text, i) => {
            const color = i < currentQuestion.answers.length ? undefined : 'blue'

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
                      {i < currentQuestion.answers.length && (
                        <Header size="small">{i + 1})</Header>
                      )}
                    </div>
                    <div className={styles.textCell}>
                      <Header
                        size="small"
                        color={color}
                        style={{
                          fontStyle:
                            i < currentQuestion.answers.length ? 'italic' : 'normal',
                        }}
                      >
                        {text}
                        {votesData[i] && votesData[i].didAuthUserVote && (
                          <div className={styles.myAnswerArrowContainer}>
                            <Popup
                              inverted
                              content={t('question.content.myAnswer')}
                              trigger={
                                <Icon {...APP_ICONS.answered} style={{ width: '16px' }} />
                              }
                            />
                          </div>
                        )}
                      </Header>
                    </div>
                  </div>
                  <div>
                    <div
                      className={styles.votesCountCell}
                      style={{
                        borderLeft:
                          votesCount && i < currentQuestion.answers.length
                            ? '1px solid rgba(34, 36, 38, 0.15)'
                            : 'none',
                      }}
                    >
                      <Header size="small" color="blue">
                        {votesCount}
                      </Header>
                    </div>
                  </div>
                </div>
                {i < currentQuestion.answers.length - 1 && (
                  <Divider style={{ margin: '7px 0 8px 0' }} />
                )}
                {i === currentQuestion.answers.length - 1 && (
                  <Divider style={{ margin: '7px 0 18px 0' }} />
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
              width: SIZE_CONFIG[columnChartData.length].chartContainerWidth + 'px',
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

export default Stats
