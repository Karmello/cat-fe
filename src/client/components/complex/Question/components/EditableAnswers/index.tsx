import React from 'react'
import { ButtonGroup, Button, Box } from '@material-ui/core'

import { TextInput } from 'client/components/index'

import { MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS, ANSWER_INPUT_MAX_LENGTH } from 'shared/utils/index'
import useGlobalStyles from 'client/styles'
import dict from './../../dictionary'

type TProps = {
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (no: number) => void
}

const EditableAnswers = ({ currentNumOfAnswers, setCurrentNumOfAnswers }: TProps) => {
  //
  const onAddAnswerClick = () => {
    if (currentNumOfAnswers < MAX_NUM_OF_ANSWERS) setCurrentNumOfAnswers(currentNumOfAnswers + 1)
  }

  const onRemoveAnswerClick = () => {
    if (currentNumOfAnswers > MIN_NUM_OF_ANSWERS) setCurrentNumOfAnswers(currentNumOfAnswers - 1)
  }

  const globalClasses = useGlobalStyles()

  return (
    <Box mb={3}>
      <div className={globalClasses.rightAligned} style={{ marginBottom: '25px' }}>
        <ButtonGroup color="secondary">
          <Button
            onClick={() => currentNumOfAnswers > MIN_NUM_OF_ANSWERS && onRemoveAnswerClick()}
            variant="contained"
          >
            {dict.answers.buttons.remove}
          </Button>
          <Button
            onClick={() => currentNumOfAnswers < MAX_NUM_OF_ANSWERS && onAddAnswerClick()}
            variant="contained"
          >
            {dict.answers.buttons.add}
          </Button>
        </ButtonGroup>
      </div>
      {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => (
        <TextInput
          key={n}
          name={`answers[${n - 1}].text`}
          label={dict.answers.getLabel(n)}
          maxLength={ANSWER_INPUT_MAX_LENGTH}
          allowSpecialChars={true}
        />
      ))}
    </Box>
  )
}

export default EditableAnswers
