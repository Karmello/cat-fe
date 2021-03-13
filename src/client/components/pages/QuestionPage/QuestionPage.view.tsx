import React from 'react'
import { Dispatch } from 'redux'
import { Segment, Placeholder } from 'semantic-ui-react'
import get from 'lodash/get'

import { PageKey, TBrowseQuestionsFormValues, TRemoteData, TModal } from 'utils/index'
import { AnswerQuestionForm } from 'client/components/index'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  modal: TModal
  currentPageKey: PageKey
  browseQuestionsForm: TBrowseQuestionsFormValues
}

export default (props: TProps) => {
  //
  const question = get(props.remoteData, 'questions.data[0]', null)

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
