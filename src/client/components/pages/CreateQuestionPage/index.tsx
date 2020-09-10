import React from 'react'
import { connect } from 'react-redux'
import { Header, Icon, Divider, Message } from 'semantic-ui-react'

import { IUser } from 'shared/utils/index'
import { CreateQuestionForm } from 'client/components/index'
import dict from 'client/components/dictionary'
import { TStore } from 'utils/index'

type TProps = {
  userData: IUser
}

export const CreateQuestionPage = ({ userData }: TProps) => (
  <>
    <Header
      as="h3"
      dividing
      icon={<Icon name="question circle" color="blue" />}
      content={dict.createNewQuestion}
    />
    <Message size="tiny" info content={dict.youCanAddUpToNumOfAnswers} />
    <Divider hidden />
    <CreateQuestionForm userData={userData} />
  </>
)

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    userData: store.remoteData.user,
  })
)(CreateQuestionPage)
