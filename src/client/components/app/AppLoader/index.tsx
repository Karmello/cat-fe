import React from 'react'
import { connect } from 'react-redux'
import { Loader } from 'semantic-ui-react'

import { TStore, ModalName } from 'utils/index'
import dict from 'dictionary/index'

type TProps = {
  isLoading: boolean
  currentQuestionId: string
}

const AppLoader = ({ isLoading, currentQuestionId }: TProps) =>
  isLoading && !currentQuestionId ? (
    <Loader indeterminate active={true} content={dict.app.appLoader.content} />
  ) : null

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    isLoading: store.app.isLoading,
    currentQuestionId: store.modal[ModalName.QuestionModal].questionId,
  })
)(AppLoader)
