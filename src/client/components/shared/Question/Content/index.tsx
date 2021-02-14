import React from 'react'
import { Message, Icon, Header, Segment } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { QuestionForm, QuestionStats } from 'client/components/index'
import { didVote } from 'client/helpers/index'

type TProps = {
  children?: any
  inputData: IQuestion
  disableForm?: boolean
  showStats?: boolean
}

export default (props: TProps) => {
  //
  let _didVote = false
  if (props.inputData && props.inputData._id) _didVote = didVote(props.inputData)

  return (
    <>
      <Message
        info
        content={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Icon name="question circle outline" color="grey" size="big" />
            <Header>
              <div style={{ fontStyle: 'italic', paddingLeft: '10px' }}>{props.inputData.text}</div>
            </Header>
          </div>
        }
        attached
      />
      <Segment attached="bottom">
        {!_didVote ? (
          <QuestionForm {...props}>
            {resetForm => {
              if (props.children) props.children(resetForm)
            }}
          </QuestionForm>
        ) : (
          <QuestionStats inputData={props.inputData} showStats={props.showStats} />
        )}
      </Segment>
    </>
  )
}
