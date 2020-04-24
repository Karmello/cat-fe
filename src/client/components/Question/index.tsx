import React from 'react'

import CreateQuestion from './variants/CreateQuestion'
import AnswerQuestion from './variants/AnswerQuestion'

import { T_QuestionModel } from 'utils/index'

type T_Props = {
  create?: boolean
  inputData?: T_QuestionModel
}

const Question = ({ create, inputData }: T_Props) => {
  //
  if (create) {
    return <CreateQuestion />
  } else {
    return <AnswerQuestion inputData={inputData} />
  }
}

export default Question
