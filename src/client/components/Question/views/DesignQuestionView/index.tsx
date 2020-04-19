import React from 'react'
import { InjectedFormProps, SubmitHandler } from 'redux-form'
import { ButtonGroup, Button } from '@material-ui/core'

import { T_QuestionModel } from 'utils/index'
import { Layout, EditableAnswers, QuestionField, Options } from './../../components/index'
import dict from './../../dictionary'

import {
  onResetButtonClick,
  onPreviewButtonClick,
} from './../../variants/CreateQuestion/onHandlers'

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

const DesignQuestionView = (props: InjectedFormProps & T_Props) => {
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

  return (
    <Layout
      title={dict.header.title.createQuestion}
      subheader={dict.header.subheader.createQuestion}
    >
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
          <Button
            disabled={pristine || submitting}
            onClick={onResetButtonClick(setCurrentNumOfAnswers, reset)}
            variant="outlined"
          >
            {dict.actions.reset}
          </Button>
          <Button
            onClick={onPreviewButtonClick(handleSubmit, onValidationSuccess)}
            variant="contained"
          >
            {dict.actions.preview}
          </Button>
        </ButtonGroup>
      </div>
    </Layout>
  )
}

export default DesignQuestionView
