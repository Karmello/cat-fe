import React from 'react'
import { connect } from 'react-redux'
import { Icon } from 'semantic-ui-react'

import { TStore, APP_ICONS } from 'utils/index'
import { didVote } from 'client/helpers/index'

const QuestionStatusArea = ({ remoteData, currentQuestionId, inputData }) => {
  //
  const Content = () => (
    <span>
      {remoteData.user && remoteData.user._id === inputData.userId && (
        <span style={{ marginRight: '5px' }}>
          <Icon {...APP_ICONS.created} fitted bordered size="small" />
        </span>
      )}
      {didVote(inputData) && (
        <span style={{ marginRight: '5px' }}>
          <Icon {...APP_ICONS.answered} fitted bordered size="small" />
        </span>
      )}
      {inputData.watched && (
        <span>
          <Icon {...APP_ICONS.watched} fitted bordered size="small" />
        </span>
      )}
    </span>
  )

  if (currentQuestionId) {
    return (
      <span style={{ marginLeft: '15px' }}>
        <Content />
      </span>
    )
  } else {
    return (
      <div style={{ marginTop: '10px' }}>
        <Content />
      </div>
    )
  }
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
  currentQuestionId: store.app.currentQuestionId,
}))(QuestionStatusArea)
