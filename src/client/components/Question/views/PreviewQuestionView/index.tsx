import React from 'react'
import { ButtonGroup, Button, Typography } from '@material-ui/core'

import { T_QuestionModel } from 'utils/index'
import SingleChoiceAnswers from './../../components/SingleChoiceAnswers'
import MultipleChoiceAnswers from './../../components/MultipleChoiceAnswers'
import Layout from './../../components/Layout'
import dict from './../../dictionary'

type T_Props = {
  onBackButtonClick: () => void
  onCreateButtonClick: (formValues: T_QuestionModel) => () => void
  formValues: T_QuestionModel
  currentNumOfAnswers: number
}

const PreviewQuestionView = ({
  onBackButtonClick,
  onCreateButtonClick,
  formValues,
  currentNumOfAnswers,
}: T_Props) => {
  return (
    <Layout
      title={dict.header.title.previewQuestion}
      subheader={dict.header.subheader.previewQuestion}
    >
      <div>
        <div>
          <Typography variant="h5">{formValues.question}</Typography>
        </div>
        <div>
          {formValues.options.multipleChoice ? (
            <MultipleChoiceAnswers
              formValues={formValues}
              currentNumOfAnswers={currentNumOfAnswers}
            />
          ) : (
            <SingleChoiceAnswers
              formValues={formValues}
              currentNumOfAnswers={currentNumOfAnswers}
            />
          )}
        </div>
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
