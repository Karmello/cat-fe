import React from 'react'
import { ButtonGroup, Button, LinearProgress, Box } from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import { TExistingQuestionFormValues, TFormProps } from 'utils/index'
import { FormLayout, TextAvatar, TextInput } from 'client/components/index'
import { SelectableAnswers, MaxSelectableInfo } from './../../components/index'
import dict from '../../dictionary'
import useGlobalStyles from 'client/styles'

type TProps = {
  isLoading: boolean
  inputData: IQuestion
  formValues: TExistingQuestionFormValues
  onAnswerButtonClick: () => void
  closeAppModal?: () => void
}

const AnswerQuestionView = ({
  isLoading,
  inputData,
  formValues,
  onAnswerButtonClick,
  closeAppModal,
  change,
}: TProps & TFormProps) => {
  //
  const globalClasses = useGlobalStyles()

  return (
    <>
      {isLoading && <LinearProgress />}
      <FormLayout
        AvatarComponent={<TextAvatar text="Q" bgColor="LIGHT_GREEN" />}
        title={dict.header.title.existing}
        subheader={dict.header.subheader.existing(inputData)}
        closeAppModal={closeAppModal}
        stretch
      >
        <div>
          <TextInput text={inputData.text} />
          <SelectableAnswers
            disabled={isLoading}
            inputData={inputData}
            formValues={formValues}
            change={change}
          />
          <MaxSelectableInfo
            numOfAnswers={inputData.answers.length}
            multipleChoice={inputData.options.multipleChoice}
            maxSelectable={inputData.options.maxSelectable}
          />
        </div>
        <div>
          <div className={globalClasses.centered}>
            <Box mb={5}>
              <ButtonGroup variant="contained" color="secondary" disabled={isLoading}>
                <Button onClick={onAnswerButtonClick}>{dict.actions.answer}</Button>
              </ButtonGroup>
            </Box>
          </div>
        </div>
      </FormLayout>
    </>
  )
}

export default AnswerQuestionView
