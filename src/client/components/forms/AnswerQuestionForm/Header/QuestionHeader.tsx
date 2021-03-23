import React from 'react'
import { connect } from 'react-redux'
import { Button, Icon, Grid } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { TStore, PageKey } from 'utils/index'
import QuestionOptionsDropdown from './../OptionsDropdown/QuestionOptionsDropdown'

type TProps = {
  currentPageKey: PageKey
  questions: { count: number }
  no?: number
  didVote: boolean
  showColumnChart: boolean
  makingRequest: boolean
  setMakingRequest: (isMaking: boolean) => void
  inputData: IQuestion
  onNavPrevClick: () => void
  onNavNextClick: () => void
  onToggleStatsClick: () => void
}

const QuestionHeader = (props: TProps) => {
  //
  const showQuickNavigation =
    props.questions.count > 1 && props.currentPageKey === PageKey.BrowseQuestionsPage

  return (
    <div style={{ display: 'flex' }}>
      <div>
        <QuestionOptionsDropdown {...props} />
      </div>
      <div>
        {props.didVote && (
          <div style={{ paddingLeft: '2px' }}>
            <Button icon onClick={props.onToggleStatsClick}>
              {props.showColumnChart ? <Icon name="unordered list" /> : <Icon name="chart bar" />}
            </Button>
          </div>
        )}
      </div>
      <div style={{ flex: 1 }}>
        {showQuickNavigation && (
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
}

export default connect((store: TStore) => ({
  currentPageKey: store.app.currentPageKey,
  questions: store.remoteData.questions,
}))(QuestionHeader)
