import React from 'react'
import { Field } from 'redux-form'
import { Autocomplete } from '@material-ui/lab'
import { TextField } from '@material-ui/core'

import { checkPresence } from 'client/validation/index'
import { TAtomProps } from 'utils/index'
import dict from './dictionary'
import useStyles from './styles'

type TProps = {
  name: string
  label: string
  data: { value: string; label: string }[]
  change: (field: string, value: any) => void
  disabled?: boolean
}

const AutoComplete = ({ name, label, data, change, disabled }: TProps) => {
  //
  const classes = useStyles()

  return (
    <Field
      name={name}
      label={label}
      validate={[checkPresence]}
      disabled={disabled}
      component={({ input, meta: { touched, error } }: TAtomProps) => {
        //
        const value = data.find(item => item.value === input.value) || null

        return (
          <Autocomplete
            classes={{
              popupIndicator: classes.popupIndicator,
              clearIndicator: classes.clearIndicator,
            }}
            options={data}
            value={value}
            disabled={disabled}
            blurOnSelect
            onChange={(e, value) => change(name, value ? value.value : '')}
            getOptionLabel={option => option.label}
            getOptionSelected={(option, value) => value && option.value === value.value}
            renderOption={option => <React.Fragment>{option.label}</React.Fragment>}
            renderInput={params => (
              <TextField
                {...params}
                value={value}
                variant="outlined"
                label={label}
                error={touched && Boolean(error)}
                helperText={touched && error}
                placeholder={dict.placeholder}
                disabled={disabled}
                fullWidth
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        )
      }}
    />
  )
}

export default AutoComplete
