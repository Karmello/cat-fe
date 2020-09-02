import React from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'
import { Header, Icon, Divider } from 'semantic-ui-react'

import { TStore, TRemoteData } from 'utils/index'
import { BrowseQuestionsForm, QuestionList } from 'client/components/index'
import dict from 'client/components/dictionary'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
}

const BrowseQuestionsPage = ({ dispatch, remoteData }: TProps) => (
  <>
    <Header
      as="h3"
      dividing
      icon={<Icon name="browser" color="blue" />}
      content={dict.browseQuestions}
    />
    <Divider hidden />
    <BrowseQuestionsForm dispatch={dispatch} remoteData={remoteData} />
    <QuestionList dispatch={dispatch} remoteData={remoteData} />
  </>
)

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(BrowseQuestionsPage)
