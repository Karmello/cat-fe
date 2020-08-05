import React from 'react'
import { ButtonGroup, Button } from '@material-ui/core'

import { TNewQuestionFormValues } from 'utils/index'
import { FormLayout, TextAvatar, TextInput } from 'client/components/index'
import useGlobalStyles from 'client/styles'
import { DrySelectableAnswers, MaxSelectableInfo } from './../../components/index'
import dict from './../../dictionary'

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

  const { multipleChoice, maxSelectable } = formValues.options

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <FormLayout
        AvatarComponent={<TextAvatar text="Q" bgColor="LIGHT_GREEN" />}
        title={dict.header.title.new}
        subheader={dict.header.subheader.preview}
        stretch
      >
        <div>
          <TextInput text={formValues.text} />
          <DrySelectableAnswers inputData={formValues} currentNumOfAnswers={currentNumOfAnswers} />
          <MaxSelectableInfo
            numOfAnswers={currentNumOfAnswers}
            multipleChoice={multipleChoice}
            maxSelectable={maxSelectable}
          />
        </div>
        <div>
          <div className={globalClasses.rightAligned}>
            <ButtonGroup variant="contained" color="secondary">
              <Button onClick={onBackButtonClick}>{dict.actions.back}</Button>
              <Button onClick={onCreateButtonClick}>{dict.actions.create}</Button>
            </ButtonGroup>
          </div>
        </div>
      </FormLayout>
    </div>
  )
}

export default PreviewQuestionView
