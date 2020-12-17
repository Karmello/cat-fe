import React from 'react'
import { Grid, Icon, Label, Divider } from 'semantic-ui-react'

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
          <Grid key={i}>
            <Grid.Row columns={3}>
              <Grid.Column width={1} textAlign="right">
                <Label circular color="blue" size="medium">
                  {i + 1}
                </Label>
              </Grid.Column>
              <Grid.Column width={13} textAlign="left">
                <span
                  style={{
                    fontWeight: item.votesInfo.didVote ? 'bold' : 'normal',
                    marginLeft: '7px',
                    fontStyle: 'italic',
                  }}
                >
                  {item.text}
                </span>
              </Grid.Column>
              <Grid.Column width={2}>
                {item.votesInfo.didVote && <Icon name="check" color="green" />}
              </Grid.Column>
            </Grid.Row>
            {i < inputData.answers.length - 1 && <Divider style={{ margin: 0 }} />}
          </Grid>
        ))}
      </Grid.Column>
    </Grid.Row>
  </Grid>
)

export default QuestionStats
