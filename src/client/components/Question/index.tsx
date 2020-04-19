import React from 'react'

import CreateQuestion from './variants/CreateQuestion'
import AnswerQuestion from './variants/AnswerQuestion'

import { existingQuestionMock } from 'mocks/questions'

type T_Props = {
  create?: boolean
}

const Question = ({ create }: T_Props) => {
  //
  if (create) {
    return <CreateQuestion />
  } else {
    return <AnswerQuestion inputData={existingQuestionMock} />
  }
}

export default Question
