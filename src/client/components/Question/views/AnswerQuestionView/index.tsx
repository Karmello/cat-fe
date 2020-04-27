import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { TQuestionModel } from 'utils/index'
import { Layout, SelectableAnswers, QuestionField } from './../../components/index'
import dict from '../../dictionary'
import useGlobalStyles from 'client/styles'

type TProps = {
  isLoading: boolean
  inputData: TQuestionModel
  onAnswerButtonClick: () => void
}

const AnswerQuestionView = ({ isLoading, inputData, onAnswerButtonClick }: TProps) => {
  //
  const globalClasses = useGlobalStyles()

  return (
    <Layout
      title={dict.header.title.existing}
      subheader={dict.header.subheader.existing(inputData.no)}
    >
      <div>
        <QuestionField text={inputData.text} />
        <SelectableAnswers inputData={inputData} disabled={isLoading} />
      </div>
      <div>
        <div className={globalClasses.centered}>
          <ButtonGroup variant="contained" color="secondary" disabled={isLoading}>
            <Button onClick={onAnswerButtonClick}>{dict.actions.answer}</Button>
          </ButtonGroup>
        </div>
      </div>
    </Layout>
  )
}

export default AnswerQuestionView
