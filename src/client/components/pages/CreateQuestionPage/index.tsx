import React from 'react'
import { connect } from 'react-redux'
import { Header, Icon, Divider, Segment } from 'semantic-ui-react'

import { IUser, MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'shared/utils/index'
import { CreateQuestionForm } from 'client/components/index'
import dict from 'dictionary/index'
import { TStore } from 'utils/index'

type TProps = {
  userData: IUser
}

export const CreateQuestionPage = ({ userData }: TProps) => (
  <>
    <Segment tertiary textAlign="center">
      <Header as="h3">
        <div style={{ position: 'relative', top: '2px' }}>
          <Icon name="write" color="blue" />
          {dict.createQuestionPage.header}
        </div>
      </Header>
    </Segment>
    <Divider hidden />
    <CreateQuestionForm
      userData={userData}
      minNumOfAnswers={MIN_NUM_OF_ANSWERS}
      maxNumOfAnswers={MAX_NUM_OF_ANSWERS}
    />
  </>
)

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    userData: store.remoteData.user,
  })
)(CreateQuestionPage)
