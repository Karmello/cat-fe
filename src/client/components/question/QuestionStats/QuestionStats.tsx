import React from 'react'
import { Header, Divider, Icon, Segment } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import { getVotesData } from 'client/helpers/index'

import { ColumnChart } from 'client/components/index'
import { getStatsData } from './helpers'

type TProps = {
  inputData: IQuestion
  showColumnChart: boolean
}

const QuestionStats = ({ inputData, showColumnChart }: TProps) => {
  //
  const votesData = getVotesData(inputData)
  const totalVotesNum = votesData.reduce((acc, current) => (acc += current.numOfVotes), 0)
  const statsData = getStatsData(votesData, totalVotesNum)

  return (
    <>
      {!showColumnChart && (
        <Segment basic>
          {inputData.answers.map((text, i) => (
            <div key={i}>
              <div style={{ display: 'flex', alignItems: 'center', minWidth: '200px' }}>
                <div>
                  <Header size="small">{i + 1})</Header>
                </div>
                <div style={{ flex: 1 }}>
                  <Header
                    size="small"
                    color="grey"
                    style={{ fontStyle: 'italic', padding: '0 15px 0 15px' }}
                  >
                    {text}
                  </Header>
                </div>
                <div style={{ width: '60px' }}>
                  <Header size="small" color="blue">
                    {statsData[i].percentage + '%'}
                  </Header>
                </div>
                <div style={{ width: '18px' }}>
                  {votesData[i].didAuthUserVote && <Icon {...APP_ICONS.answered} />}
                </div>
              </div>
              {i < inputData.answers.length - 1 && <Divider style={{ margin: '7px 0 7px 0' }} />}
            </div>
          ))}
        </Segment>
      )}
      {showColumnChart && (
        <div
          style={{
            width: '425px',
            height: '425px',
            margin: '0 auto',
          }}
        >
          <ColumnChart data={statsData.filter(item => item.votes > 0)} totalVotes={totalVotesNum} />
        </div>
      )}
    </>
  )
}

export default QuestionStats
