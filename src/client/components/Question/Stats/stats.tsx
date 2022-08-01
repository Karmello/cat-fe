import { useState } from 'react'
import { Header, Divider, Icon, Segment } from 'semantic-ui-react'

import { APP_ICONS } from 'client/utils'
import { getVotesData } from 'client/helpers'
import { useCurrentQuestionContext } from 'client/hooks'
import dict from 'client/dictionary'

import ColumnChart from './ColumnChart/column-chart'
import { getStatsData } from './helpers'

const Stats = () => {
  //
  const { currentQuestion } = useCurrentQuestionContext()
  const [highlightedRowNo, setHighlightedRowNo] = useState<number>(null)

  const votesData = getVotesData(currentQuestion)
  const totalVotesNum = votesData.reduce((acc, current) => (acc += current.numOfVotes), 0)
  const statsData = getStatsData(votesData, totalVotesNum)

  return (
    <>
      <Segment basic>
        {[...currentQuestion.answers, dict.modals.question.content.together].map(
          (text, i) => {
            //
            let color

            if (i + 1 === highlightedRowNo) {
              color = 'yellow'
            } else {
              color = i < currentQuestion.answers.length ? undefined : 'blue'
            }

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
                      paddingRight: '15px',
                      visibility:
                        i < currentQuestion.answers.length ? 'visible' : 'hidden',
                    }}
                  >
                    <Header size="small">{i + 1})</Header>
                  </div>
                  <div style={{ flex: 3 }}>
                    <Header
                      size="small"
                      color={color}
                      style={{
                        fontStyle:
                          i < currentQuestion.answers.length ? 'italic' : 'normal',
                      }}
                    >
                      {text}
                    </Header>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      textAlign: 'center',
                    }}
                  >
                    <Header size="small" color="blue">
                      {statsData[i]
                        ? statsData[i].votes > 0
                          ? `${statsData[i].votes}x`
                          : '-'
                        : `${totalVotesNum}x`}
                    </Header>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      textAlign: 'center',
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
                  <div style={{ width: '18px' }}>
                    {votesData[i] && votesData[i].didAuthUserVote && (
                      <Icon {...APP_ICONS.answered} />
                    )}
                  </div>
                </div>
                {i < currentQuestion.answers.length && (
                  <Divider style={{ margin: '7px 0 8px 0' }} />
                )}
              </div>
            )
          }
        )}
      </Segment>
      <div style={{ margin: '0 auto' }}>
        <ColumnChart
          data={statsData.filter(item => item.votes > 0)}
          totalVotes={totalVotesNum}
          setHighlightedRowNo={setHighlightedRowNo}
        />
      </div>
    </>
  )
}

export default Stats
