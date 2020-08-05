import React from 'react'
import { Avatar } from '@material-ui/core'

import * as colors from 'utils/constants/colors'

type TProps = {
  text: string
  bgColor: string
}

const TextAvatar = ({ text = '', bgColor }: TProps) => (
  <Avatar
    style={{
      color: colors.BLACK,
      backgroundColor: colors[bgColor],
      fontSize: '14px',
    }}
  >
    <b>{text}</b>
  </Avatar>
)

export default TextAvatar
