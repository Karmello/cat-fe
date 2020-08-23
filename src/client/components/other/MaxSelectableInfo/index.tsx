import React from 'react'
import { Typography, Box } from '@material-ui/core'

import { MIN_NUM_OF_ANSWERS } from 'shared/utils/index'
import dict from 'client/components/dictionary'

type TProps = {
  numOfAnswers: number
  multipleChoice: boolean
  maxSelectable: number
}

const MaxSelectableInfo = ({ numOfAnswers, multipleChoice, maxSelectable }: TProps) => {
  //
  if (multipleChoice && numOfAnswers > MIN_NUM_OF_ANSWERS) {
    return (
      <Box mt={3}>
        <Typography>
          {dict.maxSelectableAnswers}: <b>{maxSelectable}</b>
        </Typography>
      </Box>
    )
  }

  return null
}

export default MaxSelectableInfo
