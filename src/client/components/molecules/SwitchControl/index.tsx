import React, { useState } from 'react'
import { FormControlLabel } from '@material-ui/core'

import { Switch } from 'client/components/index'

type TProps = {
  labels: string[]
  labelPlacement: 'start' | 'end'
  onChange: (checked: boolean) => void
}

const SwitchControl = ({ labels, labelPlacement, onChange }: TProps) => {
  //
  const [checked, setChecked] = useState(false)

  return (
    <FormControlLabel
      control={
        <Switch
          checked={checked}
          onChange={() => {
            setChecked(!checked)
            onChange(!checked)
          }}
        />
      }
      label={labels[Number(checked)]}
      labelPlacement={labelPlacement}
    />
  )
}

export default SwitchControl
