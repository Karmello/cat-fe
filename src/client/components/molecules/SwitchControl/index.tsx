import React, { useState } from 'react'
import { Field } from 'redux-form'
import { FormControlLabel } from '@material-ui/core'

import { Switch } from 'client/components/index'
import { TAtomProps } from 'utils/index'

type TProps = {
  name?: string
  labels: string[]
  labelPlacement: 'start' | 'end'
  onChange?: (checked: boolean) => void
}

const SwitchControl = ({ name, labels, labelPlacement, onChange }: TProps) => {
  //
  const [checked, setChecked] = useState(false)

  if (name) {
    return (
      <Field
        name={name}
        component={({ label, input, ...custom }: TAtomProps) => (
          <FormControlLabel
            control={<Switch checked={Boolean(input.value)} />}
            label={input.value ? labels[1] : labels[0]}
            labelPlacement={labelPlacement}
            {...input}
            {...custom}
          />
        )}
        label={labels}
      ></Field>
    )
  } else if (onChange) {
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
        label={checked ? labels[1] : labels[0]}
        labelPlacement={labelPlacement}
      />
    )
  }
}

export default SwitchControl
