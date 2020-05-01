import React from 'react'
import { FormControlLabel, Checkbox, Typography } from '@material-ui/core'
import { TAtomProps } from 'utils/index'

export default ({ label, input, ...custom }: TAtomProps) => (
  <Typography style={{ fontStyle: 'italic' }} gutterBottom>
    <FormControlLabel
      label={label}
      value={input.value}
      control={<Checkbox color="primary" />}
      {...input}
      {...custom}
    />
  </Typography>
)
