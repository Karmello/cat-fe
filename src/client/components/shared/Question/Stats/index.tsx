import React from 'react'
import { Segment, Header, Divider, Icon } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import { getTotalVotes } from 'client/helpers'

import ColumnChart from './ColumnChart'

type TProps = {
  inputData: IQuestion
}

const QuestionStats = ({ inputData }: TProps) => (
  <div
    style={{
      display: 'flex',
      flexFlow: 'row wrap',
      justifyContent: 'center',
      alignItems: 'top',
    }}
  >
    <div>
      <Segment>
        {inputData.answers.map((item, i) => (
          <div key={i}>
            <div style={{ display: 'flex', alignItems: 'center', minWidth: '200px' }}>
              <div>
                <Header size="small">{i + 1})</Header>
              </div>
              <div style={{ flex: 1 }}>
                <Header
                  size="small"
                  color={item.votesInfo.didVote ? 'blue' : undefined}
                  style={{ fontStyle: 'italic', padding: '0 15px 0 15px' }}
                >
                  {item.text}
                </Header>
              </div>
              <div style={{ width: '18px' }}>
                {item.votesInfo.didVote && <Icon {...APP_ICONS.answered} />}
              </div>
            </div>
            {i < inputData.answers.length - 1 && <Divider style={{ margin: '7px 0 7px 0' }} />}
          </div>
        ))}
      </Segment>
    </div>
    <div style={{ display: 'flex', flex: 1 }}>
      <div style={{ width: '425px', margin: '0 auto' }}>
        <ColumnChart inputData={inputData} totalVotes={getTotalVotes(inputData)} />
      </div>
    </div>
  </div>
)

export default QuestionStats
