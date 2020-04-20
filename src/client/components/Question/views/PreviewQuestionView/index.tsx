import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { T_QuestionModel } from 'utils/index'
import { Layout, DrySelectableAnswers, QuestionField } from './../../components/index'
import dict from './../../dictionary'

type T_Props = {
  onBackButtonClick: () => void
  onCreateButtonClick: () => void
  formValues: T_QuestionModel
  currentNumOfAnswers: number
}

const PreviewQuestionView = ({
  onBackButtonClick,
  onCreateButtonClick,
  formValues,
  currentNumOfAnswers,
}: T_Props) => (
  <Layout title={dict.header.title.new} subheader={dict.header.subheader.preview}>
    <div>
      <QuestionField inputData={formValues} />
      <DrySelectableAnswers inputData={formValues} currentNumOfAnswers={currentNumOfAnswers} />
    </div>
    <div>
      <ButtonGroup color="primary" fullWidth>
        <Button onClick={onBackButtonClick} variant="outlined">
          {dict.actions.back}
        </Button>
        <Button onClick={onCreateButtonClick} variant="contained">
          {dict.actions.create}
        </Button>
      </ButtonGroup>
    </div>
  </Layout>
)

export default PreviewQuestionView
