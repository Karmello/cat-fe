import React from 'react'
import { Button, Icon, Grid } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { TRemoteData, TModal } from 'utils/index'
import QuestionOptionsDropdown from './../OptionsDropdown/QuestionOptionsDropdown'

type TProps = {
  no?: number
  didVote: boolean
  showStats: boolean
  showQuickNavigation: boolean
  makingRequest: boolean
  setMakingRequest: (isMaking: boolean) => void
  inputData: IQuestion
  remoteData?: TRemoteData
  modal?: TModal
  onNavPrevClick: () => void
  onNavNextClick: () => void
  onToggleStatsClick: () => void
}

const View = (props: TProps) => (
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
