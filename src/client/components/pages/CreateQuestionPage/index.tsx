import React, { FunctionComponent } from 'react'

import { Question } from 'client/components'

const CreateQuestionPage: FunctionComponent = () => (
  <div style={{ marginTop: '25px' }}>
    <Question create />
  </div>
)

export default CreateQuestionPage
