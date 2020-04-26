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
      title={dict.header.title.answered}
      subheader={dict.header.subheader.existing(inputData._id)}
    >
      <div>
        <QuestionField text={inputData.text} />
        {inputData.answers.map((item, i) => (
          <div key={i}>
            {item.text} - {item.votes.length}
          </div>
        ))}
      </div>
      <div></div>
    </Layout>
  )
}

export default QuestionStatsView
