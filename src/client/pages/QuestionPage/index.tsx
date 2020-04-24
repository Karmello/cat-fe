import React, { FunctionComponent } from 'react'
import { connect } from 'react-redux'

import { Question } from 'client/components'
import { T_Store, T_QuestionModel } from 'utils/index'

type T_Props = {
  questionData: T_QuestionModel
}

const QuestionPage: FunctionComponent<T_Props> = ({ questionData }) => (
  <Question inputData={questionData} />
)

export default connect((store: T_Store) => ({
  questionData: store.remoteData.question,
}))(QuestionPage)
