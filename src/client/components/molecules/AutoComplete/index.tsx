import React from 'react'
import { Field } from 'redux-form'
import { Autocomplete } from '@material-ui/lab'
import { TextField } from '@material-ui/core'

import { TAtomProps } from 'utils/index'

type TProps = {
  name: string
  label: string
  data: { value: string; label: string }[]
  change: (field: string, value: any) => void
}

const AutoComplete = ({ name, label, data, change }: TProps) => {
  return (
    <Field
      name={name}
      label={label}
      component={({ input }: TAtomProps) => (
        <Autocomplete
          options={data}
          disablePortal
          value={data.find(item => item.value === input.value)}
          autoHighlight
          blurOnSelect
          onChange={(e, value) => change(name, value ? value.value : '')}
          getOptionLabel={option => option.label}
          getOptionSelected={(option, value) => value && option.value === value.value}
          renderOption={option => <React.Fragment>{option.label}</React.Fragment>}
          renderInput={params => (
            <TextField
              {...params}
              variant="outlined"
              label={label}
              fullWidth
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />
      )}
    />
  )
}

export default AutoComplete
