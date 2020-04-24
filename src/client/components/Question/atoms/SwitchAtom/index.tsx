import React from 'react'
import { Switch, FormControlLabel } from '@material-ui/core'
import { withStyles } from '@material-ui/core/styles'

import { T_AtomProps, HAWKES_BLUE, BLACK } from 'utils/index'

const StyledSwitch = withStyles({
  switchBase: {
    color: HAWKES_BLUE,
    '&$checked': {
      color: HAWKES_BLUE,
    },
    '&$checked + $track': {
      backgroundColor: BLACK,
    },
  },
  checked: {},
  track: {},
})(Switch)

export default ({ label, input, ...custom }: T_AtomProps) => (
  <FormControlLabel
    control={<StyledSwitch checked={Boolean(input.value)} />}
    label={input.value ? label[1] : label[0]}
    labelPlacement="start"
    {...input}
    {...custom}
  />
)
