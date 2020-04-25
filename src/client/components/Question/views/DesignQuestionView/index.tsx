import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { TCreateQuestionFormValues, TFormProps } from 'utils/index'
import { Layout, EditableAnswers, QuestionField, Options } from './../../components/index'
import initialValues from './../../variants/CreateQuestion/initialValues'
import dict from './../../dictionary'
import useStyles from './../../styles'

type TProps = {
  onValidationSuccess: () => void
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (newNumOfAnswers: number) => void
  formValues: TCreateQuestionFormValues
}

const DesignQuestionView = (props: TProps & TFormProps) => {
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
        <QuestionField editable text={formValues.text} />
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
