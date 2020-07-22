import React from 'react'
import { Field } from 'redux-form'

import { Select } from 'client/components/index'

type TProps = {
  name: string
  label: string
  options: { value: string; label: string }[]
}

const SelectControl = ({ name, label, options }: TProps) => (
  <Field name={name} label={label} component={Select} options={options} />
)

export default SelectControl
