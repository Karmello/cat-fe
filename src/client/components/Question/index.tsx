import React from 'react'

import {
  Button,
  ButtonGroup,
  Paper,
  TextField,
  Divider,
  RadioGroup,
  Radio,
  FormControlLabel,
} from '@material-ui/core'

import { makeStyles } from '@material-ui/core/styles'

import dict from './dictionary'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    '& > *': {
      margin: theme.spacing(1),
      width: theme.spacing(100),
      height: theme.spacing(50),
    },
  },
}))

const handleChange = () => {}

const Question = () => {
  const classes = useStyles()
  return (
    <div className={classes.root}>
      <Paper elevation={3}>
        <TextField id="outlined-basic" label={dict.question.label} variant="outlined" />
        <Divider />
        <RadioGroup aria-label="gender" name="gender1" value={1} onChange={handleChange}>
          <FormControlLabel value="female" control={<Radio />} label="Female" />
          <FormControlLabel value="male" control={<Radio />} label="Male" />
          <FormControlLabel value="other" control={<Radio />} label="Other" />
          <FormControlLabel
            value="disabled"
            disabled
            control={<Radio />}
            label="(Disabled option)"
          />
        </RadioGroup>
        <Divider />
        <ButtonGroup color="primary">
          <Button variant="outlined">{dict.buttonGroup.clear}</Button>
          <Button variant="contained">{dict.buttonGroup.submit}</Button>
        </ButtonGroup>
      </Paper>
    </div>
  )
}

export default Question
