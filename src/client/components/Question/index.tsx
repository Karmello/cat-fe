import React from 'react'

import CreateQuestion from './variants/CreateQuestion'
import AnswerQuestion from './variants/AnswerQuestion'

import { TQuestionModel } from 'utils/index'

type TProps = {
  create?: boolean
  inputData?: TQuestionModel
}

const Question = ({ create, inputData }: TProps) => {
  //
  if (create) {
    return <CreateQuestion />
  } else {
    return <AnswerQuestion inputData={inputData} />
  }
}

export default Question
