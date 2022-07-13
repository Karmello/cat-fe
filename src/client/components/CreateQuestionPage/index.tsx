import React from 'react'
import { Divider } from 'semantic-ui-react'

import { PageKey } from 'utils/index'
import { CreateQuestionForm, MySection } from 'client/components/index'

export const CreateQuestionPage = () => (
  <MySection name={PageKey.CreateQuestionPage}>
    <CreateQuestionForm />
    <Divider hidden section />
  </MySection>
)

export default CreateQuestionPage
