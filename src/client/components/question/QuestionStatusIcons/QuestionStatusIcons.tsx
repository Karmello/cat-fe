import React from 'react'
import { connect } from 'react-redux'
import { Icon } from 'semantic-ui-react'
import get from 'lodash/get'

import { IUser, IQuestion } from 'shared/utils/index'
import { APP_ICONS, TStore } from 'utils/index'
import { wasQuestionAnsweredByAuthUser } from 'client/helpers/index'
import dict from 'dictionary/index'

type TProps = {
  user: IUser
  inputData: IQuestion
  isFollowedByAuthUser: boolean
}

const QuestionStatusIcons = ({ user, inputData, isFollowedByAuthUser }: TProps) => (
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
    {wasQuestionAnsweredByAuthUser(inputData) && (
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
    {isFollowedByAuthUser && (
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
