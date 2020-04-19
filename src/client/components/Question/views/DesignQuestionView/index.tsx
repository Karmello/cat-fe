import React from 'react'
import { SubmitHandler } from 'redux-form'
import { ButtonGroup, Button } from '@material-ui/core'

import { T_QuestionModel } from 'utils/index'
import { Layout, EditableAnswers, QuestionField, Options } from './../../components/index'
import initialValues from './../../variants/CreateQuestion/initialValues'
import dict from './../../dictionary'

type T_Props = {
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (newNumOfAnswers: number) => void
  onValidationSuccess: () => void
  pristine: boolean
  submitting: boolean
  reset: () => void
  handleSubmit: SubmitHandler
  formValues: T_QuestionModel
}

const DesignQuestionView = (props: T_Props) => {
  //
  const {
    currentNumOfAnswers,
    setCurrentNumOfAnswers,
    reset,
    pristine,
    submitting,
    handleSubmit,
    onValidationSuccess,
    formValues,
  } = props

  const onResetButtonClick = () => {
    setCurrentNumOfAnswers(Object.keys(initialValues.answers).length)
    reset()
  }

  const onPreviewButtonClick = handleSubmit(() => onValidationSuccess())

  return (
    <Layout title={dict.header.title.new} subheader={dict.header.subheader.desing}>
      <div>
        <QuestionField editable inputData={formValues} />
        <EditableAnswers
          currentNumOfAnswers={currentNumOfAnswers}
          setCurrentNumOfAnswers={setCurrentNumOfAnswers}
        />
        <Options />
      </div>
      <div>
        <ButtonGroup color="primary" fullWidth>
          <Button disabled={pristine || submitting} onClick={onResetButtonClick} variant="outlined">
            {dict.actions.reset}
          </Button>
          <Button onClick={onPreviewButtonClick} variant="contained">
            {dict.actions.preview}
          </Button>
        </ButtonGroup>
      </div>
    </Layout>
  )
}

export default DesignQuestionView
