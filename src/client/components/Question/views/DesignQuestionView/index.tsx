import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { T_QuestionModel, T_FormProps } from 'utils/index'
import { Layout, EditableAnswers, QuestionField, Options } from './../../components/index'
import initialValues from './../../variants/CreateQuestion/initialValues'
import dict from './../../dictionary'
import useStyles from './../../styles'

type T_Props = {
  onValidationSuccess: () => void
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (newNumOfAnswers: number) => void
  formValues: T_QuestionModel
}

const DesignQuestionView = (props: T_Props & T_FormProps) => {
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

  const classes = useStyles()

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
        <div className={classes.buttonGroupRightAlign}>
          <ButtonGroup variant="contained" color="secondary">
            <Button onClick={() => !pristine && !submitting && onResetButtonClick()}>
              {dict.actions.reset}
            </Button>
            <Button onClick={onPreviewButtonClick}>{dict.actions.preview}</Button>
          </ButtonGroup>
        </div>
      </div>
    </Layout>
  )
}

export default DesignQuestionView
