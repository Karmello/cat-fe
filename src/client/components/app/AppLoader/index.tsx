import React from 'react'
import { connect } from 'react-redux'

import { Spinner } from 'client/components/index'
import { TStore } from 'utils/index'

type TProps = {
  isLoading: boolean
  appModalQuestionId: string
}

// const AppLoader = ({ isLoading, appModalQuestionId }: TProps) => (
//   <Spinner visible={isLoading && !appModalQuestionId} />
// )

const AppLoader = ({ isLoading, appModalQuestionId }: TProps) => null

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
  appModalQuestionId: store.app.appModalQuestionId,
}))(AppLoader)
