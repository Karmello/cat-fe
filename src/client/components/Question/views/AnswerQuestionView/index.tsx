import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { T_QuestionModel, T_AnswerModel } from 'utils/index'
import { Layout, SelectableAnswers, QuestionField } from './../../components/index'
import dict from '../../dictionary'

type T_Props = {
  inputData: T_QuestionModel
  outputData: T_AnswerModel
}

const AnswerQuestionView = ({ inputData, outputData }: T_Props) => {
  //
  const onAnswerButtonClick = () => alert(JSON.stringify(outputData, null, '  '))

  return (
    <Layout
      title={dict.header.title.existing}
      subheader={dict.header.subheader.existing(inputData.id)}
    >
      <div>
        <QuestionField inputData={inputData} />
        <SelectableAnswers inputData={inputData} />
      </div>
      <div>
        <ButtonGroup color="primary" fullWidth>
          <Button onClick={onAnswerButtonClick} variant="contained">
            {dict.actions.answer}
          </Button>
        </ButtonGroup>
      </div>
    </Layout>
  )
}

export default AnswerQuestionView
