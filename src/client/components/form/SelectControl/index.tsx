import React from 'react'
import { Field } from 'redux-form'
import { Box } from '@material-ui/core'

import { Select } from 'client/components/index'

type TProps = {
  name: string
  label: string
  options: { value: string; label: string }[]
}

const SelectControl = ({ name, label, options }: TProps) => (
  <Box mb={3}>
    <Field name={name} label={label} component={Select} options={options} />
  </Box>
)

export default SelectControl
