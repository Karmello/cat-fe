import React from 'react'
import { Field } from 'redux-form'
import { Typography } from '@material-ui/core'

import { QUESTION_MAX_LENGTH, T_QuestionModel } from 'utils/index'
import { checkPresence, checkMaxLength } from './../../validation/index'
import { TextFieldAtom } from './../../atoms/index'
import dict from './../../dictionary'

const checkQuestionkMaxLength = checkMaxLength(QUESTION_MAX_LENGTH)

type T_Props = {
  editable?: boolean
  inputData: T_QuestionModel
}

const QuestionField = ({ editable, inputData }: T_Props) => {
  if (editable) {
    return (
      <Field
        name="question"
        component={TextFieldAtom}
        label={dict.question.label}
        validate={[checkPresence, checkQuestionkMaxLength]}
      />
    )
  } else {
    return <Typography variant="h5">{inputData.question}</Typography>
  }
}

export default QuestionField
