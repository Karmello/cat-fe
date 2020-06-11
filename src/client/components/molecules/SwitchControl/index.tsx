import React, { useState, useEffect } from 'react'
import { FormControlLabel } from '@material-ui/core'

import { Switch } from 'client/components/index'

type TProps = {
  labels: string[]
  labelPlacement: 'start' | 'end'
  onChange: (checked: boolean) => void
  initialValue?: boolean
}

const SwitchControl = ({ labels, labelPlacement, onChange, initialValue }: TProps) => {
  //
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    if (initialValue !== undefined) setChecked(initialValue)
  }, [initialValue])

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
