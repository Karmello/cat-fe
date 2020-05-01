import React from 'react'
import { FormControlLabel, Radio, RadioGroup, Typography } from '@material-ui/core'
import { TAtomProps } from 'utils/index'

export default ({ input, ...custom }: TAtomProps) => {
  const keys = Object.keys(custom.items)
  return (
    <RadioGroup {...input} {...custom}>
      {Array.from({ length: keys.length }, (v, i) => i).map(i => (
        <Typography key={i} style={{ fontStyle: 'italic' }} gutterBottom>
          <FormControlLabel
            value={String(i)}
            control={<Radio color="primary" />}
            label={custom.items[keys[i]]}
            disabled={custom.disabled}
          />
        </Typography>
      ))}
    </RadioGroup>
  )
}
