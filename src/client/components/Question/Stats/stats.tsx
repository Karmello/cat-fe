import { useTranslation } from 'react-i18next'
import { Header, Divider, Icon, Segment, Popup } from 'semantic-ui-react'

import { IQuestion } from 'atw-shared/utils'
import { APP_ICONS } from 'client/utils'

import ColumnChart from './column-chart'
import { getStatsData, getVotesData } from './helpers'

type Props = {
  currentQuestion: IQuestion
}

const Stats = ({ currentQuestion }: Props) => {
  const { t } = useTranslation()

  const votesData = getVotesData(currentQuestion)
  const totalVotesNum = votesData.reduce((acc, current) => (acc += current.numOfVotes), 0)
  const statsData = getStatsData(votesData, totalVotesNum)

  return (
    <div style={{ display: 'flex', flexFlow: 'column nowrap', alignItems: 'flex-start' }}>
      <div style={{ width: '100%' }}>
        <Segment id="question-stats-list" basic>
          {[...currentQuestion.answers, t('question.content.together')].map((text, i) => {
            const color = i < currentQuestion.answers.length ? undefined : 'blue'

            return (
              <div key={i}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    minWidth: '200px',
                  }}
                >
                  <div
                    style={{
                      visibility:
                        i < currentQuestion.answers.length ? 'visible' : 'hidden',
                      textAlign: 'right',
                      width: '20px',
                    }}
                  >
                    <Header size="small">{i + 1})</Header>
                  </div>
                  <div style={{ flex: 4 }}>
                    <Header
                      size="small"
                      color={color}
                      style={{
                        fontStyle:
                          i < currentQuestion.answers.length ? 'italic' : 'normal',
                        paddingLeft: 15,
                      }}
                    >
                      {text}
                    </Header>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      borderRight: '1px solid rgba(34, 36, 38, 0.15)',
                    }}
                  >
                    {votesData[i] && votesData[i].didAuthUserVote && (
                      <Popup
                        inverted
                        content={t('question.content.myAnswer')}
                        trigger={<Icon {...APP_ICONS.answered} />}
                      />
                    )}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      borderRight: '1px solid rgba(34, 36, 38, 0.15)',
                    }}
                  >
                    <Header size="small" color="blue">
                      {statsData[i]
                        ? statsData[i].votes > 0
                          ? `${statsData[i].percentage}%`
                          : '-'
                        : ''}
                    </Header>
                  </div>
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <Header size="small" color="blue">
                      {statsData[i]
                        ? statsData[i].votes > 0
                          ? `${statsData[i].votes}x`
                          : '-'
                        : `${totalVotesNum}x`}
                    </Header>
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
      <div style={{ margin: '0 auto', marginTop: 50 }}>
        <ColumnChart
          data={statsData.filter(item => item.votes > 0)}
          totalVotes={totalVotesNum}
        />
      </div>
    </div>
  )
}

export default Stats
