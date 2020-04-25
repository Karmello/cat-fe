import React from 'react'

import { TQuestionModel } from 'utils/index'
import { Layout, QuestionField } from './../../components/index'
import dict from '../../dictionary'

type TProps = {
  inputData: TQuestionModel
}

const QuestionStatsView = ({ inputData }: TProps) => {
  //
  return (
    <Layout
      title={dict.header.title.existing}
      subheader={dict.header.subheader.existing(inputData._id)}
    >
      <div>
        <QuestionField text={inputData.text} />
        <div>stats ...</div>
      </div>
      <div></div>
    </Layout>
  )
}

export default QuestionStatsView
