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
      <ButtonGroup className={classes.buttonGroupRightAligned} color="primary">
        <Button
          disabled={currentNumOfAnswers === MIN_NUM_OF_ANSWERS}
          onClick={onRemoveAnswerClick}
          variant="outlined"
        >
          {dict.answers.buttons.remove}
        </Button>
        <Button
          disabled={currentNumOfAnswers === MAX_NUM_OF_ANSWERS}
          onClick={onAddAnswerClick}
          variant="outlined"
        >
          {dict.answers.buttons.add}
        </Button>
      </ButtonGroup>
      {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => (
        <Grow in={true} timeout={250}>
          <Field
            name={`answers.answer${n}`}
            component={TextFieldAtom}
            label={`${dict.answers.label} ${n}`}
            margin="dense"
            key={n}
            validate={[checkPresence, checkAnswerMaxLength]}
          />
        </Grow>
      ))}
      <Box component="span" display="block" p={1} />
    </div>
  )
}

export default EditableAnswers
