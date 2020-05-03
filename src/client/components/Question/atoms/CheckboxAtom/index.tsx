import React from 'react'
import { FormControlLabel, Checkbox, Typography } from '@material-ui/core'
import { TAtomProps } from 'utils/index'

export default ({ label, input, ...custom }: TAtomProps) => (
  <FormControlLabel
    label={
      <Typography style={{ fontStyle: 'italic' }} gutterBottom>
        {label}
      </Typography>
    }
    value={input.value}
    control={<Checkbox color="primary" />}
    {...input}
    {...custom}
  />
)
