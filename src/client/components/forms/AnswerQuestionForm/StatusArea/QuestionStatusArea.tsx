import React from 'react'
import { connect } from 'react-redux'
import { Icon } from 'semantic-ui-react'

import { IUser, IQuestion } from 'shared/utils/index'
import { APP_ICONS, TStore } from 'utils/index'
import { didVote } from 'client/helpers/index'
import dict from 'dictionary/index'

type TProps = {
  user: IUser
  inputData: IQuestion
  currentQuestionId: string
}

const QuestionStatusArea = ({ user, currentQuestionId, inputData }: TProps) => {
  //
  const Content = ({ marginRight }) => (
    <span>
      {user && user._id === inputData.userId && (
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
      <div style={{ marginTop: '5px' }}>
        <Content marginRight="5px" />
      </div>
    )
  } else {
    return (
      <div style={{ marginBottom: '10px' }}>
        <Content marginRight="3px" />
      </div>
    )
  }
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
}))(QuestionStatusArea)
