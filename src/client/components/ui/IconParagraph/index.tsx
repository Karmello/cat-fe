import React from 'react'

import { Typography } from '@material-ui/core'
import { WarningTwoTone } from '@material-ui/icons'

type TProps = {
  text: string
}

const IconParagraph = ({ text }: TProps) => (
  <div style={{ display: 'flex' }}>
    <div style={{ paddingRight: '5px' }}>
      <WarningTwoTone />
    </div>
    <div>
      <Typography display="inline" color="error">
        {text}
      </Typography>
    </div>
  </div>
)

export default IconParagraph
