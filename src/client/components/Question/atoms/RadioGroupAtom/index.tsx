import React from 'react'
import { FormControlLabel, Radio, RadioGroup } from '@material-ui/core'
import { T_AtomProps } from 'utils/index'

export default ({ input, ...custom }: T_AtomProps) => {
  const keys = Object.keys(custom.items)
  return (
    <RadioGroup {...input} {...custom}>
      {Array.from({ length: keys.length }, (v, i) => i).map(i => (
        <FormControlLabel
          key={i}
          value={String(i)}
          control={<Radio color="primary" />}
          label={custom.items[keys[i]]}
        />
      ))}
    </RadioGroup>
  )
}
