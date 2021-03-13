import React from 'react'
import { Button, Icon, Grid } from 'semantic-ui-react'

import { TAnswerQuestionFormProps } from 'utils/index'
import QuestionOptionsDropdown from './../OptionsDropdown/QuestionOptionsDropdown'

const View = (props: TAnswerQuestionFormProps) => (
  <div style={{ display: 'flex' }}>
    <div>
      <QuestionOptionsDropdown {...props} />
    </div>
    <div>
      {props.didVote && (
        <div style={{ paddingLeft: '2px' }}>
          <Button icon onClick={props.onToggleStatsClick}>
            {props.showStats ? <Icon name="unordered list" /> : <Icon name="chart bar" />}
          </Button>
        </div>
      )}
    </div>
    <div style={{ flex: 1 }}>
      {props.showQuickNavigation && (
        <Grid.Column verticalAlign="middle">
          <Button.Group floated="right">
            <Button icon="left chevron" onClick={props.onNavPrevClick} />
            <Button.Or text={props.no} />
            <Button icon="right chevron" onClick={props.onNavNextClick} />
          </Button.Group>
        </Grid.Column>
      )}
    </div>
  </div>
)

export default View
