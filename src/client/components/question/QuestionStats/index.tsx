import React from 'react'
import { Grid, Header, Message, Divider } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { ColumnChart } from 'client/components/index'
import { getTotalVotes } from 'client/helpers'

type TProps = {
  inputData: IQuestion
  closeAppModal: () => void
}

const QuestionStats = ({ inputData, closeAppModal }: TProps) => (
  <Grid stackable centered>
    <Grid.Row columns={2}>
      <Grid.Column>
        <Header as="h4" content={inputData.text} dividing />
        <Divider hidden />
        {inputData.answers.map((item, i) => (
          <Message
            key={i}
            as="h4"
            content={i + 1 + ') ' + item.text}
            color={item.votesInfo.didVote ? 'violet' : 'green'}
          />
        ))}
      </Grid.Column>
      <Grid.Column>
        <div style={{ width: '500px', maxWidth: '100%', margin: '0 auto' }}>
          <ColumnChart inputData={inputData} totalVotes={getTotalVotes(inputData)} />
        </div>
      </Grid.Column>
    </Grid.Row>
  </Grid>
)

export default QuestionStats
