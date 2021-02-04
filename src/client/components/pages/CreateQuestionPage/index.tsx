import React from 'react'
import { connect } from 'react-redux'
import { Divider } from 'semantic-ui-react'

import { IUser, MIN_NUM_OF_ANSWERS } from 'shared/utils/index'
import { TStore, PageKey } from 'utils/index'
import { CreateQuestionForm, PageSection } from 'client/components/index'

type TProps = {
  userData: IUser
}

export const CreateQuestionPage = ({ userData }: TProps) => (
  <PageSection name={PageKey.CreateQuestionPage}>
    <CreateQuestionForm userData={userData} minNumOfAnswers={MIN_NUM_OF_ANSWERS} />
    <Divider hidden section />
  </PageSection>
)

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    userData: store.remoteData.user,
  })
)(CreateQuestionPage)
