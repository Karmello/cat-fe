import React from 'react'
import { ButtonGroup, Button, LinearProgress, Box } from '@material-ui/core'

import { IQuestion } from 'shared/utils/index'
import { CardLayout, QuestionAvatar } from 'client/components/index'
import { SelectableAnswers, QuestionField } from './../../components/index'
import dict from '../../dictionary'
import useGlobalStyles from 'client/styles'

type TProps = {
  isLoading: boolean
  inputData: IQuestion
  onAnswerButtonClick: () => void
  closeAppModal?: () => void
}

const AnswerQuestionView = ({
  isLoading,
  inputData,
  onAnswerButtonClick,
  closeAppModal,
}: TProps) => {
  //
  const globalClasses = useGlobalStyles()

  return (
    <>
      {isLoading && <LinearProgress />}
      <CardLayout
        AvatarComponent={<QuestionAvatar />}
        title={dict.header.title.existing}
        subheader={dict.header.subheader.existing(inputData)}
        closeAppModal={closeAppModal}
        stretch
      >
        <div>
          <QuestionField text={inputData.text} />
          <SelectableAnswers inputData={inputData} disabled={isLoading} />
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
      </CardLayout>
    </>
  )
}

export default AnswerQuestionView
