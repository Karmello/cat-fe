import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { T_QuestionModel } from 'utils/index'
import { Layout, SelectableAnswers, QuestionField } from './../../components/index'
import { onAnswerButtonClick } from './../../helpers/index'
import dict from '../../dictionary'

type T_Props = {
  inputData: T_QuestionModel
  outputData: T_QuestionModel
}

const AnswerQuestionView = ({ inputData, outputData }: T_Props) => {
  return (
    <Layout
      title={dict.header.title.answerQuestion(inputData.id)}
      subheader={dict.header.subheader.answerQuestion}
    >
      <div>
        <QuestionField inputData={inputData} />
        <SelectableAnswers inputData={inputData} />
      </div>
      <div>
        <ButtonGroup color="primary" fullWidth>
          <Button onClick={onAnswerButtonClick(outputData)} variant="contained">
            {dict.actions.answer}
          </Button>
        </ButtonGroup>
      </div>
    </Layout>
  )
}

export default AnswerQuestionView
