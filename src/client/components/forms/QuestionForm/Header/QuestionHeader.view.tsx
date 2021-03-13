import React from 'react'
import { Button, Header, Grid } from 'semantic-ui-react'

import { TQuestionProps } from 'utils/index'

import QuestionStatusArea from './../StatusArea/QuestionStatusArea'

const View = (props: TQuestionProps) => (
  <Grid columns={props.showQuickNavigation ? 2 : 1}>
    <Grid.Column verticalAlign="middle">
      <Header as="h3">
        <QuestionStatusArea
          remoteData={props.remoteData}
          currentQuestionId={props.inputData._id}
          inputData={props.inputData}
        />
      </Header>
    </Grid.Column>
    {props.showQuickNavigation && (
      <Grid.Column verticalAlign="middle">
        <Button.Group floated="right">
          <Button icon="left chevron" onClick={props.onNavPrevClick} />
          <Button.Or text={props.no} />
          <Button icon="right chevron" onClick={props.onNavNextClick} />
        </Button.Group>
      </Grid.Column>
    )}
  </Grid>
)

export default View
