import React from 'react'
import { Grid, Segment, Header, Divider } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { ColumnChart } from 'client/components/index'
import { getTotalVotes } from 'client/helpers'

type TProps = {
  inputData: IQuestion
}

const QuestionStats = ({ inputData }: TProps) => (
  <Segment basic>
    <div
      style={{
        display: 'flex',
        flexFlow: 'row wrap',
        alignItems: 'top',
        height: '415px',
        padding: '15px',
      }}
    >
      <div style={{ maxWidth: '400px', marginBottom: '50px' }}>
        {inputData.answers.map((item, i) => (
          <div key ={i}>
            <div style={{ display: 'flex' }}>
              <div>
                <Header size="small">{i + 1})</Header>
              </div>
              <div style={{ fontStyle: 'italic', paddingLeft: '7px' }}>
                <Header size="small" color={item.votesInfo.didVote ? 'blue' : undefined}>
                  {item.text}
                </Header>
              </div>
            </div>
            {i < inputData.answers.length - 1 && <Divider style={{ margin: '7px 0 7px 0' }} />}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flex: 1, alignItems: 'top' }}>
        <div style={{ width: '425px', margin: '0 auto' }}>
          <ColumnChart inputData={inputData} totalVotes={getTotalVotes(inputData)} />
        </div>
      </div>
    </div>
  </Segment>
)

export default QuestionStats
