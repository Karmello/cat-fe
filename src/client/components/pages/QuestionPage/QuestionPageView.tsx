import React from 'react'
import { connect } from 'react-redux'
import { Segment, Placeholder } from 'semantic-ui-react'
import get from 'lodash/get'

import { TRemoteData, TStore } from 'utils/index'
import { AnswerQuestionForm } from 'client/components/index'

type TProps = {
  remoteData: TRemoteData
}

const QuestionPageView = ({ remoteData }: TProps) => {
  //
  const question = get(remoteData, 'questions.data[0]', null)

  if (!question) {
    return (
      <Placeholder fluid style={{ height: '75px' }}>
        <Placeholder.Image rectangular />
      </Placeholder>
    )
  } else {
    return (
      <Segment raised>
        <AnswerQuestionForm inputData={question} />
      </Segment>
    )
  }
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(QuestionPageView)
