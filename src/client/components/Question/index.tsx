import React from 'react'

import NewQuestion from './variants/NewQuestion'
import ExistingQuestion from './variants/ExistingQuestion'

import { IQuestion } from 'shared/utils/index'

type TProps = {
  create?: boolean
  inputData?: IQuestion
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
