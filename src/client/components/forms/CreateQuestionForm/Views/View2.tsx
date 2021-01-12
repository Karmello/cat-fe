import React from 'react'
import { Button } from 'semantic-ui-react'

import { QuestionContent } from 'client/components/index'
import dict from 'dictionary/index'

export default ({ values, isSubmitting, onSubmitBtnClick, onGoBack }) => (
  <>
    <QuestionContent disableForm={isSubmitting} inputData={values} />
    <Button floated="right" color="blue" disabled={isSubmitting} onClick={onSubmitBtnClick}>
      {dict.createQuestionPage.buttons.create}
    </Button>
    <Button floated="right" color="blue" disabled={isSubmitting} onClick={onGoBack} basic>
      {dict.createQuestionPage.buttons.back}
    </Button>
  </>
)
