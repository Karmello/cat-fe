import React from 'react'
import { Button, Icon } from 'semantic-ui-react'

import { TQuestionProps } from 'utils/index'
import dict from 'dictionary/index'
import QuestionOptionsDropdown from './../OptionsDropdown/QuestionOptionsDropdown'

const QuestionFooter = (props: TQuestionProps) => (
  <div style={{ display: 'flex' }}>
    <div>
      <QuestionOptionsDropdown {...props} />
    </div>
    {props.didVote && (
      <div style={{ paddingLeft: '2px' }}>
        <Button icon onClick={props.onToggleStatsClick}>
          {props.showStats ? <Icon name="unordered list" /> : <Icon name="chart bar" />}
        </Button>
      </div>
    )}
    {!props.didVote && (
      <div style={{ flex: 1, textAlign: 'right' }}>
        <Button
          content={dict.modals.buttons.answer}
          labelPosition="right"
          icon="checkmark"
          positive
          disabled={props.disabled}
          type="submit"
          onClick={props.onQuestionSubmitClick}
          style={{ margin: 0 }}
        />
      </div>
    )}
  </div>
)

export default QuestionFooter
