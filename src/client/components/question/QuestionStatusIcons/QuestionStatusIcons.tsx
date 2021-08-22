import React from 'react'
import { connect } from 'react-redux'
import { Icon } from 'semantic-ui-react'

import { IUser, IQuestion } from 'shared/utils/index'
import { APP_ICONS, TStore } from 'utils/index'
import dict from 'dictionary/index'

type TProps = {
  user: IUser
  inputData: IQuestion
  isFollowedByRequestor: boolean
  wasAnsweredByAuthUser: boolean
}

const QuestionStatusIcons = ({
  user,
  inputData,
  isFollowedByRequestor,
  wasAnsweredByAuthUser,
}: TProps) => (
  <span>
    {user && user._id === inputData.creatorId && (
      <span title={dict.browseQuestionsPage.fields.filter.created}>
        <Icon
          {...APP_ICONS.created}
          fitted
          bordered
          size="small"
          style={{ backgroundColor: 'white' }}
        />
      </span>
    )}
    {wasAnsweredByAuthUser && (
      <span title={dict.browseQuestionsPage.fields.filter.answered}>
        <Icon
          {...APP_ICONS.answered}
          fitted
          bordered
          size="small"
          style={{ backgroundColor: 'white' }}
        />
      </span>
    )}
    {isFollowedByRequestor && (
      <span title={dict.browseQuestionsPage.fields.filter.followed}>
        <Icon
          {...APP_ICONS.followed}
          fitted
          bordered
          size="small"
          style={{ backgroundColor: 'white' }}
        />
      </span>
    )}
  </span>
)

export default connect((store: TStore) => ({
  user: store.remoteData.user,
}))(QuestionStatusIcons)
