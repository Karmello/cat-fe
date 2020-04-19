import React from 'react'
import { Field, InjectedFormProps, SubmitHandler } from 'redux-form'
import { ButtonGroup, Button, Box } from '@material-ui/core'

import { QUESTION_MAX_LENGTH, MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'utils/index'
import { renderTextField, renderSwitch } from './../../helpers/render'
import { checkPresence, checkMaxLength } from './../../helpers/validation'
import Layout from './../../components/Layout'
import dict from './../../dictionary'
import useStyles from './../../styles'

import {
  onResetButtonClick,
  onPreviewButtonClick,
  onRemoveAnswerClick,
  onAddAnswerClick,
} from './../../variants/CreateQuestion/onHandlers'

const checkQuestionkMaxLength = checkMaxLength(QUESTION_MAX_LENGTH)

type T_Props = {
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (newNumOfAnswers: number) => void
  onValidationSuccess: () => void
  pristine: boolean
  submitting: boolean
  reset: () => void
  handleSubmit: SubmitHandler
}

const DesignQuestionView = (props: InjectedFormProps & T_Props) => {
  //
  const classes = useStyles()

  const {
    currentNumOfAnswers,
    setCurrentNumOfAnswers,
    reset,
    pristine,
    submitting,
    handleSubmit,
    onValidationSuccess,
  } = props

  return (
    <Layout
      title={dict.header.title.createQuestion}
      subheader={dict.header.subheader.createQuestion}
    >
      <div>
        <div>
          <Field
            name="question"
            component={renderTextField}
            label={dict.question.label}
            validate={[checkPresence, checkQuestionkMaxLength]}
          />
        </div>
        <div>
          {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => (
            <Field
              name={`answers.answer${n}`}
              component={renderTextField}
              label={`${dict.answers.label} ${n}`}
              margin="dense"
              key={n}
              validate={[checkPresence]}
            />
          ))}
          <Box component="span" display="block" p={1} />
          <ButtonGroup className={classes.buttonGroupRightAligned} color="primary">
            <Button
              disabled={currentNumOfAnswers === MIN_NUM_OF_ANSWERS}
              onClick={onRemoveAnswerClick(currentNumOfAnswers, setCurrentNumOfAnswers)}
              variant="outlined"
            >
              {dict.answers.buttons.remove}
            </Button>
            <Button
              disabled={currentNumOfAnswers === MAX_NUM_OF_ANSWERS}
              onClick={onAddAnswerClick(currentNumOfAnswers, setCurrentNumOfAnswers)}
              variant="outlined"
            >
              {dict.answers.buttons.add}
            </Button>
          </ButtonGroup>
        </div>
        <div>
          <Field
            name="options.multipleChoice"
            component={renderSwitch}
            label={[dict.options.choiceMode.single, dict.options.choiceMode.multiple]}
          ></Field>
        </div>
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
