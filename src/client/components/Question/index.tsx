import React from 'react'

import NewQuestion from './variants/NewQuestion'
import ExistingQuestion from './variants/ExistingQuestion'

import { TQuestionModel } from 'utils/index'

type TProps = {
  create?: boolean
  inputData?: TQuestionModel
}

const Question = ({ create, inputData }: TProps) => {
  //
  if (create) {
    return <NewQuestion />
  } else {
    return <ExistingQuestion inputData={inputData} />
  }
}

export default Question
