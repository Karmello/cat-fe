import React from 'react'
import { connect } from 'react-redux'
import { Loader } from 'semantic-ui-react'

import { TStore } from 'utils/index'

type TProps = {
  isLoading: boolean
  appModalQuestionId: string
}

const AppLoader = ({ isLoading, appModalQuestionId }: TProps) => (
  <Loader indeterminate active={isLoading && !appModalQuestionId} />
)

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
  appModalQuestionId: store.app.appModalQuestionId,
}))(AppLoader)
