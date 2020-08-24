import React from 'react'
import { connect } from 'react-redux'
import { Loader } from 'semantic-ui-react'

import { TStore } from 'utils/index'

type TProps = {
  isLoading: boolean
  currentQuestionId: string
}

const AppLoader = ({ isLoading, currentQuestionId }: TProps) => (
  <Loader indeterminate active={isLoading && !currentQuestionId} />
)

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
  currentQuestionId: store.app.currentQuestionId,
}))(AppLoader)
