import React from 'react'
import { Select, MenuItem, InputLabel, FormControl } from '@material-ui/core'
import { makeStyles, Theme } from '@material-ui/core/styles'
import { TAtomProps } from 'utils/index'

const useStyles = makeStyles((theme: Theme) => ({
  formControl: {
    minWidth: 120,
  },
}))

export default ({ input, label, options, ...custom }: TAtomProps) => {
  //
  const classes = useStyles()

  return (
    <FormControl variant="outlined" className={classes.formControl}>
      <InputLabel>{label}</InputLabel>
      <Select label={label} MenuProps={{ disableScrollLock: true }} {...input} {...custom}>
        {options.map(({ value, label }, i) => (
          <MenuItem key={i} value={value}>
            {label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
