import React from 'react'
import { Segment, Button, Message, Divider } from 'semantic-ui-react'

import { QuestionContent } from 'client/components/index'
import dict from 'dictionary/index'

export default ({ values, isSubmitting, onSubmitBtnClick, onGoBack }) => (
  <>
    <Message
      info
      attached="top"
      content={dict.createQuestionPage.preview.info(values.options.maxSelectable)}
    />
    <Segment attached>
      <QuestionContent disableForm={isSubmitting} inputData={values} />
    </Segment>
    <Divider hidden />
    <Button.Group floated="right">
      <Button color="blue" disabled={isSubmitting} onClick={onGoBack} basic>
        {dict.createQuestionPage.buttons.back}
      </Button>
      <Button color="blue" disabled={isSubmitting} onClick={onSubmitBtnClick}>
        {dict.createQuestionPage.buttons.create}
      </Button>
    </Button.Group>
  </>
)
