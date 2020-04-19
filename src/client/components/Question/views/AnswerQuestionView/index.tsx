import React from 'react'
import { Typography, ButtonGroup, Button } from '@material-ui/core'

import { T_QuestionModel } from 'utils/index'
import Layout from './../../components/Layout'
import dict from '../../dictionary'

type T_Props = {
  inputData: T_QuestionModel
}

const AnswerQuestionView = ({ inputData }: T_Props) => {
  //
  return (
    <Layout
      title={dict.header.title.answerQuestion(inputData.id)}
      subheader={dict.header.subheader.answerQuestion}
    >
      <div>
        <div>
          <Typography variant="h5">{inputData.question}</Typography>
        </div>
        <div></div>
      </div>
      <div>
        <ButtonGroup color="primary" fullWidth>
          <Button variant="contained">{dict.actions.answer}</Button>
        </ButtonGroup>
      </div>
    </Layout>
  )
}

export default AnswerQuestionView
