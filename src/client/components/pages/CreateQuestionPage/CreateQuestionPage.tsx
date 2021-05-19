import React from 'react'
import { Divider } from 'semantic-ui-react'

import { PageKey } from 'utils/index'
import { CreateQuestionForm, MyPageSection } from 'client/components/index'

export const CreateQuestionPage = () => (
  <MyPageSection name={PageKey.CreateQuestionPage}>
    <CreateQuestionForm />
    <Divider hidden section />
  </MyPageSection>
)

export default CreateQuestionPage
