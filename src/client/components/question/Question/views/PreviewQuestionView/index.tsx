import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { TNewQuestionFormValues } from 'utils/index'
import { Layout, DrySelectableAnswers, QuestionField } from './../../components/index'
import dict from './../../dictionary'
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

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <Layout title={dict.header.title.new} subheader={dict.header.subheader.preview} stretch>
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
    </div>
  )
}

export default PreviewQuestionView
