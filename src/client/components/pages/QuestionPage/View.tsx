import React from 'react'
import { Dispatch } from 'redux'
import { Segment, Divider, Placeholder } from 'semantic-ui-react'
import get from 'lodash/get'

import { PageKey, TBrowseQuestionsFormValues, TRemoteData } from 'utils/index'
import { QuestionHeader, QuestionContent } from 'client/components/index'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  currentPageKey: PageKey
  currentQuestionId: string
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
        <QuestionHeader
          dispatch={props.dispatch}
          inputData={question}
          remoteData={props.remoteData}
          currentPageKey={props.currentPageKey}
          currentQuestionId={props.currentQuestionId}
          browseQuestionsForm={props.browseQuestionsForm}
        />
        <Divider />
        <QuestionContent
          dispatch={props.dispatch}
          remoteData={props.remoteData}
          currentPageKey={props.currentPageKey}
          browseQuestionsForm={props.browseQuestionsForm}
          inputData={question}
        />
      </Segment>
    )
  }
}
