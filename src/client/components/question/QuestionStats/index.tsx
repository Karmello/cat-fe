import React from 'react'
import { Grid, Header, Icon, Label } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { ColumnChart } from 'client/components/index'
import { getTotalVotes } from 'client/helpers'

type TProps = {
  inputData: IQuestion
}

const QuestionStats = ({ inputData }: TProps) => (
  <Grid stackable centered>
    <Grid.Row columns={2}>
      <Grid.Column width={9} verticalAlign="middle">
        <div style={{ minWidth: '300px', maxWidth: '450px', margin: '0 auto' }}>
          <ColumnChart inputData={inputData} totalVotes={getTotalVotes(inputData)} />
        </div>
      </Grid.Column>
      <Grid.Column width={7} verticalAlign="middle" textAlign="left">
        {inputData.answers.map((item, i) => (
          <Header key={i} as="h5">
            <Label circular color="blue" size="medium">
              {i + 1}
            </Label>
            <span style={{ marginLeft: '8px' }}>
              {item.text} [{item.votesInfo.length}]
            </span>
            {item.votesInfo.didVote && (
              <span style={{ marginLeft: '8px' }}>
                <Icon name="check" color="green" />
              </span>
            )}
          </Header>
        ))}
      </Grid.Column>
    </Grid.Row>
  </Grid>
)

export default QuestionStats
