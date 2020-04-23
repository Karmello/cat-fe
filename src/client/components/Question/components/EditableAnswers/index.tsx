import React from 'react'
import { Field } from 'redux-form'
import { ButtonGroup, Button, Box, Grow } from '@material-ui/core'

import { checkPresence, checkMaxLength } from './../../validation/index'
import { TextFieldAtom } from './../../atoms/index'
import { MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS, ANSWER_MAX_LENGTH } from 'utils/index'
import dict from './../../dictionary'
import useStyles from './../../styles'

type T_Props = {
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (no: number) => void
}

const checkAnswerMaxLength = checkMaxLength(ANSWER_MAX_LENGTH)

const EditableAnswers = ({ currentNumOfAnswers, setCurrentNumOfAnswers }: T_Props) => {
  //
  const classes = useStyles()

  const onAddAnswerClick = () => {
    if (currentNumOfAnswers < MAX_NUM_OF_ANSWERS) setCurrentNumOfAnswers(currentNumOfAnswers + 1)
  }

  const onRemoveAnswerClick = () => {
    if (currentNumOfAnswers > MIN_NUM_OF_ANSWERS) setCurrentNumOfAnswers(currentNumOfAnswers - 1)
  }

  return (
    <div>
      <ButtonGroup className={classes.buttonGroupRightAligned} color="secondary">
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
      <Box component="span" display="block" p={1} />
      {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => (
        <Grow key={n} in={true} timeout={250}>
          <Field
            name={`answers.answer${n}`}
            component={TextFieldAtom}
            label={`${dict.answers.label} ${n}`}
            margin="dense"
            validate={[checkPresence, checkAnswerMaxLength]}
          />
        </Grow>
      ))}
      <Box component="span" display="block" p={1} />
    </div>
  )
}

export default EditableAnswers
