import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { TNewQuestionFormValues } from 'utils/index'
import { Layout, DrySelectableAnswers, QuestionField } from './../../components/index'
import dict from './../../dictionary'
import useStyles from './../../styles'
import useGlobalStyles from 'client/styles'

type TProps = {
  onBackButtonClick: () => void
  onCreateButtonClick: () => void
  formValues: TNewQuestionFormValues
  currentNumOfAnswers: number
}

const PreviewQuestionView = ({
  onBackButtonClick,
  onCreateButtonClick,
  formValues,
  currentNumOfAnswers,
}: TProps) => {
  //
  const globalClasses = useGlobalStyles()
  const classes = useStyles()

  return (
    <Layout title={dict.header.title.new} subheader={dict.header.subheader.preview}>
      <div>
        <QuestionField text={formValues.text} />
        <DrySelectableAnswers inputData={formValues} currentNumOfAnswers={currentNumOfAnswers} />
      </div>
      <div>
        <div className={globalClasses.rightAligned}>
          <ButtonGroup variant="contained" color="secondary">
            <Button onClick={onBackButtonClick}>{dict.actions.back}</Button>
            <Button onClick={onCreateButtonClick}>{dict.actions.create}</Button>
          </ButtonGroup>
        </div>
      </div>
    </Layout>
  )
}

export default PreviewQuestionView
