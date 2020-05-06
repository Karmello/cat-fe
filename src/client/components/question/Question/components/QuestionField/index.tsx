import React from 'react'
import { Field } from 'redux-form'
import { Typography, Box } from '@material-ui/core'

import { QUESTION_FORM_INPUT_MAX_LENGTH } from 'shared/utils/index'
import { checkPresence, checkMaxLength } from 'client/validation'
import { TextFieldAtom } from './../../atoms/index'
import dict from './../../dictionary'

const checkQuestionkMaxLength = checkMaxLength(QUESTION_FORM_INPUT_MAX_LENGTH)

type TProps = {
  editable?: boolean
  text?: string
}

const QuestionField = ({ editable, text }: TProps) => {
  if (editable) {
    return (
      <Box mb={3}>
        <Field
          name="text"
          component={TextFieldAtom}
          label={dict.question.label}
          validate={[checkPresence, checkQuestionkMaxLength]}
        />
      </Box>
    )
  } else {
    return (
      <Box mb={5}>
        <Typography variant="h6">
          <i>{text}</i>
        </Typography>
      </Box>
    )
  }
}

export default QuestionField
