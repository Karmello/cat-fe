import React from 'react'
import { Dispatch } from 'redux'
import { Segment, Divider, Placeholder } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { PageKey, TBrowseQuestionsFormValues, TRemoteData } from 'utils/index'
import { QuestionHeader, QuestionContent } from 'client/components/index'

type TProps = {
  dispatch: Dispatch
  inputData: IQuestion
  remoteData: TRemoteData
  currentPageKey: PageKey
  currentQuestionId: string
  browseQuestionsForm: TBrowseQuestionsFormValues
}

export default (props: TProps) => {
  //
  if (!props.inputData) {
    return (
      <Placeholder fluid style={{ height: '615px' }}>
        <Placeholder.Image rectangular />
      </Placeholder>
    )
  } else {
    return (
      <Segment raised>
        <QuestionHeader
          dispatch={props.dispatch}
          inputData={props.inputData}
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
          inputData={props.inputData}
        />
      </Segment>
    )
  }
}
