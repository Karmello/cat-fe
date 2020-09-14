import React from 'react'
import { Grid, Header, Icon } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { ColumnChart } from 'client/components/index'
import { getTotalVotes } from 'client/helpers'
import { letters } from 'client/components/dictionary'

type TProps = {
  inputData: IQuestion
}

const QuestionStats = ({ inputData }: TProps) => (
  <Grid stackable centered>
    <Grid.Row columns={2}>
      <Grid.Column width={8}>
        {inputData.answers.map((item, i) => (
          <Header key={i} as="h4">
            <Header.Subheader>
              {`${letters[i]}) ${item.text} [${item.votesInfo.length}]`}
              {item.votesInfo.didVote && (
                <span style={{ marginLeft: '5px' }}>
                  <Icon name="check" color="green" />
                </span>
              )}
            </Header.Subheader>
          </Header>
        ))}
      </Grid.Column>
      <Grid.Column width={8}>
        <div style={{ maxWidth: '100%', margin: '0 auto' }}>
          <ColumnChart inputData={inputData} totalVotes={getTotalVotes(inputData)} />
        </div>
      </Grid.Column>
    </Grid.Row>
  </Grid>
)

export default QuestionStats
