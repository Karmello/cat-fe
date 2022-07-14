import React from 'react'
import { Divider, Button } from 'semantic-ui-react'
import { FormikProps } from 'formik'

import { IQuestion } from 'shared/utils/index'
import { TCreateQuestionFormValues } from 'utils/index'
import { QuestionSubmitForm } from 'client/components/index'
import dict from 'dictionary/index'

import { useContext } from './context'

type TProps = {
  formikProps: FormikProps<TCreateQuestionFormValues>
}

const PreviewForm = ({ formikProps }: TProps) => {
  //
  const { values, isSubmitting, handleSubmit } = formikProps
  const { currentViewNum, setCurrentViewNum } = useContext()

  if (currentViewNum !== 2) return null

  const onSubmitBtnClick = () => handleSubmit()

  const onGoBack = () => {
    setCurrentViewNum(1)
    window.scrollTo(0, 0)
  }

  return (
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
}

export default PreviewForm
