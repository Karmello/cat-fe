import React from 'react'
import { Button, Divider } from 'semantic-ui-react'

import { TCreateQuestionFormValues } from 'utils/index'
import { QuestionSubmitForm } from 'client/components/index'
import dict from 'dictionary/index'
import { IQuestion } from 'shared/utils/index'

type TProps = {
  values: TCreateQuestionFormValues
  isSubmitting: boolean
  onSubmitBtnClick: () => void
  onGoBack: () => void
}

const CreateQuestionFormView2 = ({ values, isSubmitting, onSubmitBtnClick, onGoBack }: TProps) => (
  <div style={{ maxWidth: '450px', margin: ' 0 auto' }}>
    <QuestionSubmitForm
      previewMode={true}
      inputData={
        {
          ...values,
          answers: values.answers.filter(({ text }) => text).map(item => item.text),
        } as IQuestion
      }
    />
    <Divider hidden />
    <Button.Group floated="right">
      <Button color="blue" onClick={() => !isSubmitting && onGoBack()} basic>
        {dict.createQuestionPage.buttons.back}
      </Button>
      <Button color="blue" onClick={() => !isSubmitting && onSubmitBtnClick()}>
        {dict.createQuestionPage.buttons.create}
      </Button>
    </Button.Group>
  </div>
)

export default CreateQuestionFormView2
