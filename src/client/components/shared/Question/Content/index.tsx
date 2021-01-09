import React from 'react'
import { Message, Icon, Header } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { QuestionForm, QuestionStats } from 'client/components/index'
import { didVote } from 'client/helpers/index'

type TProps = {
  children?: any
  inputData: IQuestion
  setRefreshListAfterClose?: (refresh: boolean) => void
}

export default (props: TProps) => {
  //
  let _didVote = false
  if (props.inputData) _didVote = didVote(props.inputData)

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
      />
      {!_didVote ? (
        <QuestionForm
          inputData={props.inputData}
          setRefreshListAfterClose={props.setRefreshListAfterClose}
        >
          {resetForm => {
            if (props.children) props.children(resetForm)
          }}
        </QuestionForm>
      ) : (
        <QuestionStats inputData={props.inputData} />
      )}
    </>
  )
}
