import React from 'react'
import { SubmitHandler } from 'redux-form'

import {
  Button,
  ButtonGroup,
  Paper,
  Grid,
  Card,
  CardContent,
  CardActions,
  Box,
} from '@material-ui/core'

import { MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'utils/index'
import { onAddAnswerClick, onRemoveAnswerClick } from './../helpers/state'
import useStyles from './../styles'
import dict from './../dictionary'
import Header from './Header'

const elevation = 2

type T_Props = {
  children: any
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (currentNumOfAnswers: number) => void
  reset: () => void
  validateForm: SubmitHandler
  disableResetButton: boolean
}

const FormLayout = (props: T_Props) => {
  //
  const {
    currentNumOfAnswers,
    setCurrentNumOfAnswers,
    reset,
    validateForm,
    disableResetButton,
  } = props

  const classes = useStyles()

  return (
    <div className={classes.root}>
      <Card>
        <Header />
        <CardContent>
          <Grid container direction="column" justify="flex-start" alignItems="stretch">
            <Grid item>
              <Paper className={classes.paper} elevation={elevation}>
                {props.children.props.children[0]}
              </Paper>
            </Grid>
            <Grid item>
              <Paper className={classes.paper} elevation={elevation}>
                {props.children.props.children[1]}
                <Box component="span" display="block" p={1} />
                <ButtonGroup className={classes.buttonGroupRightAligned} color="primary">
                  <Button
                    disabled={currentNumOfAnswers === MIN_NUM_OF_ANSWERS}
                    onClick={() => onRemoveAnswerClick(currentNumOfAnswers, setCurrentNumOfAnswers)}
                    variant="outlined"
                  >
                    {dict.answers.remove}
                  </Button>
                  <Button
                    disabled={currentNumOfAnswers === MAX_NUM_OF_ANSWERS}
                    onClick={() => onAddAnswerClick(currentNumOfAnswers, setCurrentNumOfAnswers)}
                    variant="outlined"
                  >
                    {dict.answers.add}
                  </Button>
                </ButtonGroup>
              </Paper>
            </Grid>
            <Grid item>
              <Paper className={classes.paper} elevation={elevation}>
                {props.children.props.children[2]}
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
        <CardActions>
          <ButtonGroup color="primary" fullWidth>
            <Button disabled={disableResetButton} onClick={reset} variant="outlined">
              {dict.buttonGroup.reset}
            </Button>
            <Button onClick={validateForm} variant="contained">
              {dict.buttonGroup.validate}
            </Button>
          </ButtonGroup>
        </CardActions>
      </Card>
    </div>
  )
}

export default FormLayout
