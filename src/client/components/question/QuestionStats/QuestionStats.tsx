import React, { useState } from 'react'
import { Header, Divider, Icon, Segment } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import { getVotesData } from 'client/helpers/index'
import { ColumnChart } from 'client/components/index'
import dict from 'dictionary/index'

import { getStatsData } from './helpers'

type TProps = {
  inputData: IQuestion
  showColumnChart: boolean
}

const QuestionStats = ({ inputData, showColumnChart }: TProps) => {
  //
  const [highlightedRowNo, setHighlightedRowNo] = useState<number>(null)

  const votesData = getVotesData(inputData)
  const totalVotesNum = votesData.reduce((acc, current) => (acc += current.numOfVotes), 0)
  const statsData = getStatsData(votesData, totalVotesNum)

  return (
    <>
      <Segment basic>
        {[...inputData.answers, dict.modals.question.content.together].map((text, i) => (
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
                  visibility: i < inputData.answers.length ? 'visible' : 'hidden',
                }}
              >
                <Header size="small" color="grey">
                  {i + 1})
                </Header>
              </div>
              <div style={{ flex: 3 }}>
                <Header
                  size="small"
                  color={
                    i + 1 === highlightedRowNo
                      ? 'yellow'
                      : i < inputData.answers.length
                      ? 'grey'
                      : 'blue'
                  }
                  style={{ fontStyle: i < inputData.answers.length ? 'italic' : 'normal' }}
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
                {votesData[i] && votesData[i].didAuthUserVote && <Icon {...APP_ICONS.answered} />}
              </div>
            </div>
            {i < inputData.answers.length && <Divider style={{ margin: '7px 0 8px 0' }} />}
          </div>
        ))}
      </Segment>
      {showColumnChart && (
        <div style={{ margin: '0 auto' }}>
          <ColumnChart
            data={statsData.filter(item => item.votes > 0)}
            totalVotes={totalVotesNum}
            setHighlightedRowNo={setHighlightedRowNo}
          />
        </div>
      )}
    </>
  )
}

export default QuestionStats
