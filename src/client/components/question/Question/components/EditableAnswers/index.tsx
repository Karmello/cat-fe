import React from 'react'
import { Field } from 'redux-form'
import { ButtonGroup, Button, Box } from '@material-ui/core'

import { checkPresence, checkMaxLength } from 'client/validation/index'
import { TextFieldAtom } from './../../atoms/index'

import {
  MIN_NUM_OF_ANSWERS,
  MAX_NUM_OF_ANSWERS,
  QUESTION_FORM_INPUT_MAX_LENGTH,
} from 'shared/utils/index'

import useGlobalStyles from 'client/styles'
import dict from './../../dictionary'

type TProps = {
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (no: number) => void
}

const checkAnswerMaxLength = checkMaxLength(QUESTION_FORM_INPUT_MAX_LENGTH)

const EditableAnswers = ({ currentNumOfAnswers, setCurrentNumOfAnswers }: TProps) => {
  //
  const onAddAnswerClick = () => {
    if (currentNumOfAnswers < MAX_NUM_OF_ANSWERS) setCurrentNumOfAnswers(currentNumOfAnswers + 1)
  }

  const onRemoveAnswerClick = () => {
    if (currentNumOfAnswers > MIN_NUM_OF_ANSWERS) setCurrentNumOfAnswers(currentNumOfAnswers - 1)
  }

  const globalClasses = useGlobalStyles()

  return (
    <Box mb={3}>
      <div className={globalClasses.rightAligned}>
        <ButtonGroup color="secondary">
          <Button
            onClick={() => currentNumOfAnswers > MIN_NUM_OF_ANSWERS && onRemoveAnswerClick()}
            variant="contained"
          >
            {dict.answers.buttons.remove}
          </Button>
          <Button
            onClick={() => currentNumOfAnswers < MAX_NUM_OF_ANSWERS && onAddAnswerClick()}
            variant="contained"
          >
            {dict.answers.buttons.add}
          </Button>
        </ButtonGroup>
      </div>
      {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => (
        <Field
          key={n}
          name={`answers[${n - 1}].text`}
          component={TextFieldAtom}
          label={dict.answers.getLabel(n)}
          margin="dense"
          validate={[checkPresence, checkAnswerMaxLength]}
        />
      ))}
    </Box>
  )
}

export default EditableAnswers
