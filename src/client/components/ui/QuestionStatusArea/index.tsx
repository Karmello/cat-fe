import React from 'react'
import { connect } from 'react-redux'
import { Icon } from 'semantic-ui-react'

import { TStore, APP_ICONS } from 'utils/index'
import { didVote } from 'client/helpers/index'

const QuestionStatusArea = ({ remoteData, currentQuestionId, inputData }) => {
  //
  const Content = () => (
    <>
      {remoteData.user && remoteData.user._id === inputData.userId && (
        <span style={{ marginRight: '7px' }}>
          <Icon {...APP_ICONS.created} fitted />
        </span>
      )}
      {didVote(inputData) && (
        <span style={{ marginRight: '7px' }}>
          <Icon {...APP_ICONS.answered} fitted />
        </span>
      )}
      {inputData.watched && (
        <span>
          <Icon {...APP_ICONS.watched} fitted />
        </span>
      )}
    </>
  )

  if (currentQuestionId) {
    return (
      <span style={{ marginLeft: '10px' }}>
        <Content />
      </span>
    )
  } else {
    return (
      <div style={{ marginTop: '5px' }}>
        <Content />
      </div>
    )
  }
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
  currentQuestionId: store.app.currentQuestionId,
}))(QuestionStatusArea)
