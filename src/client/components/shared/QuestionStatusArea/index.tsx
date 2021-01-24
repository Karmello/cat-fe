import React from 'react'
import { Icon } from 'semantic-ui-react'

import { APP_ICONS } from 'utils/index'
import { didVote } from 'client/helpers/index'
import dict from 'dictionary/index'

const QuestionStatusArea = ({ remoteData, currentQuestionId, inputData }) => {
  //
  const Content = ({ marginRight }) => (
    <span>
      {remoteData.user && remoteData.user._id === inputData.userId && (
        <span style={{ marginRight }} title={dict.browseQuestionsPage.fields.filter.created}>
          <Icon
            {...APP_ICONS.created}
            fitted
            bordered
            size="small"
            style={{ backgroundColor: 'white' }}
          />
        </span>
      )}
      {didVote(inputData) && (
        <span style={{ marginRight }} title={dict.browseQuestionsPage.fields.filter.answered}>
          <Icon
            {...APP_ICONS.answered}
            fitted
            bordered
            size="small"
            style={{ backgroundColor: 'white' }}
          />
        </span>
      )}
      {inputData.watched && (
        <span title={dict.browseQuestionsPage.fields.filter.watched}>
          <Icon
            {...APP_ICONS.watched}
            fitted
            bordered
            size="small"
            style={{ backgroundColor: 'white' }}
          />
        </span>
      )}
    </span>
  )

  if (currentQuestionId) {
    return (
      <span style={{ marginLeft: '15px' }}>
        <Content marginRight="5px" />
      </span>
    )
  } else {
    return (
      <div style={{ marginBottom: '10px' }}>
        <Content marginRight="3px" />
      </div>
    )
  }
}

export default QuestionStatusArea
