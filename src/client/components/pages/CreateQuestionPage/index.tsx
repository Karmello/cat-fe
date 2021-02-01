import React from 'react'
import { connect } from 'react-redux'

import { IUser, MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'shared/utils/index'
import { TStore, PageKey } from 'utils/index'
import { CreateQuestionForm, SectionHeader } from 'client/components/index'

type TProps = {
  userData: IUser
}

export const CreateQuestionPage = ({ userData }: TProps) => (
  <>
    <SectionHeader componentName={PageKey.CreateQuestionPage} />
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
