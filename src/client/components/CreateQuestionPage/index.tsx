import React from 'react'
import { Divider } from 'semantic-ui-react'

import { PageKey } from 'utils/index'
import { MySection } from 'client/components/index'

import CreateQuestionForm from './CreateQuestionForm'

export const CreateQuestionPage = () => (
  <MySection name={PageKey.CreateQuestionPage}>
    <CreateQuestionForm />
    <Divider hidden section />
  </MySection>
)

export default CreateQuestionPage
