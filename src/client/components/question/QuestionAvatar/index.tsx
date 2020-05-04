import React from 'react'
import { Avatar } from '@material-ui/core'

import { LIGHT_GREEN, BLACK } from 'utils/index'
import dict from './dictionary'

type TProps = {
  no?: number
}

const QuestionAvatar = ({ no }: TProps) => (
  <Avatar
    style={{
      color: BLACK,
      backgroundColor: LIGHT_GREEN,
      fontSize: no !== undefined ? '14px' : null,
    }}
  >
    <b>
      {dict.label}
      {no !== undefined ? no : ''}
    </b>
  </Avatar>
)

export default QuestionAvatar
