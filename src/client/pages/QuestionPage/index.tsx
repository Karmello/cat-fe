import React, { FunctionComponent } from 'react'
import { connect } from 'react-redux'

import { Question } from 'client/components'
import { TStore, TQuestionModel } from 'utils/index'

type TProps = {
  questionData: TQuestionModel
}

const QuestionPage: FunctionComponent<TProps> = ({ questionData }) => (
  <Question inputData={questionData} />
)

export default connect((store: TStore) => ({
  questionData: store.remoteData.question,
}))(QuestionPage)
