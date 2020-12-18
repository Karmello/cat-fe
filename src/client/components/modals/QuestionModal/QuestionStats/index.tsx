import React from 'react'
import { Grid, Segment, Label, Divider } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { ColumnChart } from 'client/components/index'
import { getTotalVotes } from 'client/helpers'

type TProps = {
  inputData: IQuestion
}

const QuestionStats = ({ inputData }: TProps) => (
  <Segment basic padded>
    <div
      style={{
        display: 'flex',
        flexFlow: 'row wrap',
      }}
    >
      <div style={{ maxWidth: '400px' }}>
        <Grid>
          {inputData.answers.map((item, i) => (
            <>
              <Grid.Row columns={2} key={i}>
                <Grid.Column width={1} textAlign="right" verticalAlign="middle">
                  <Label circular color="blue" size="medium">
                    {i + 1}
                  </Label>
                </Grid.Column>
                <Grid.Column width={14} textAlign="left" verticalAlign="middle">
                  <div
                    style={{
                      fontWeight: item.votesInfo.didVote ? 'bold' : 'normal',
                      fontStyle: 'italic',
                      paddingLeft: '7px',
                    }}
                  >
                    {item.text}
                  </div>
                </Grid.Column>
              </Grid.Row>
              {i < inputData.answers.length - 1 && <Divider style={{ margin: 0 }} />}
            </>
          ))}
        </Grid>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ width: '425px', margin: '0 auto' }}>
          <ColumnChart inputData={inputData} totalVotes={getTotalVotes(inputData)} />
        </div>
      </div>
    </div>
  </Segment>
)

export default QuestionStats
