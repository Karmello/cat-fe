import React from 'react'
import { Field } from 'redux-form'
import { Typography } from '@material-ui/core'

import { QUESTION_FORM_INPUT_MAX_LENGTH } from 'shared/utils/index'
import { checkPresence, checkMaxLength } from './../../validation/index'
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
      <Field
        name="text"
        component={TextFieldAtom}
        label={dict.question.label}
        validate={[checkPresence, checkQuestionkMaxLength]}
      />
    )
  } else {
    return (
      <Typography variant="h6">
        <i>{text}</i>
      </Typography>
    )
  }
}

export default QuestionField
