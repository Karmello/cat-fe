import React from 'react'
import { Button, Divider } from 'semantic-ui-react'

import { AnswerQuestionForm } from 'client/components/index'
import dict from 'dictionary/index'

export default ({ values, isSubmitting, onSubmitBtnClick, onGoBack }) => (
  <div style={{ maxWidth: '450px', margin: ' 0 auto' }}>
    <AnswerQuestionForm disableForm={isSubmitting} inputData={values} />
    <Divider hidden />
    <Button.Group floated="right">
      <Button color="blue" disabled={isSubmitting} onClick={onGoBack} basic>
        {dict.createQuestionPage.buttons.back}
      </Button>
      <Button color="blue" disabled={isSubmitting} onClick={onSubmitBtnClick}>
        {dict.createQuestionPage.buttons.create}
      </Button>
    </Button.Group>
  </div>
)
