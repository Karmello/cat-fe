import React from 'react'
import { connect } from 'react-redux'
import { Icon } from 'semantic-ui-react'

import { TStore } from 'utils/index'

const QuestionStatusArea = ({ remoteData, currentQuestionId, inputData }) => {
  //
  const Content = () => (
    <>
      {remoteData.user && remoteData.user._id === inputData.userId && (
        <span>
          <Icon name="check circle outline" color="green" />
        </span>
      )}
      {inputData.watched && (
        <span>
          <Icon name="favorite" color="yellow" />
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
