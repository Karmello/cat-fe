import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { T_QuestionModel } from 'utils/index'
import { Layout, DrySelectableAnswers, QuestionField } from './../../components/index'
import dict from './../../dictionary'

type T_Props = {
  onBackButtonClick: () => void
  onCreateButtonClick: (formValues: T_QuestionModel) => () => void
  formValues: T_QuestionModel
}

const PreviewQuestionView = ({ onBackButtonClick, onCreateButtonClick, formValues }: T_Props) => {
  return (
    <Layout
      title={dict.header.title.previewQuestion}
      subheader={dict.header.subheader.previewQuestion}
    >
      <div>
        <QuestionField inputData={formValues} />
        <DrySelectableAnswers inputData={formValues} />
      </div>
      <div>
        <ButtonGroup color="primary" fullWidth>
          <Button onClick={onBackButtonClick} variant="outlined">
            {dict.actions.back}
          </Button>
          <Button onClick={onCreateButtonClick(formValues)} variant="contained">
            {dict.actions.create}
          </Button>
        </ButtonGroup>
      </div>
    </Layout>
  )
}

export default PreviewQuestionView
