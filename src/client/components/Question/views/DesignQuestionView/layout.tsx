import React from 'react'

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

import { MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS, NEW_QUESTION_PAPER_ELEVATION } from 'utils/index'
import { onAddAnswerClick, onRemoveAnswerClick } from './../../variants/CreateQuestion/onHandlers'
import Header from './../../components/Header'
import useStyles from './../../styles'
import dict from './../../dictionary'

type T_Props = {
  children: any
  currentNumOfAnswers: number
  setCurrentNumOfAnswers: (currentNumOfAnswers: number) => void
  onResetButtonClick: () => void
  onPreviewButtonClick: () => void
  disableResetButton: boolean
}

const FormLayout = (props: T_Props) => {
  //
  const {
    currentNumOfAnswers,
    setCurrentNumOfAnswers,
    onResetButtonClick,
    onPreviewButtonClick,
    disableResetButton,
  } = props

  const classes = useStyles()

  return (
    <div className={classes.root}>
      <Card>
        <Header
          title={dict.header.title.createQuestion}
          subheader={dict.header.subheader.createQuestion}
        />
        <CardContent>
          <Grid container direction="column" justify="flex-start" alignItems="stretch">
            <Grid item>
              <Paper className={classes.paper} elevation={NEW_QUESTION_PAPER_ELEVATION}>
                {props.children.props.children[0]}
              </Paper>
            </Grid>
            <Grid item>
              <Paper className={classes.paper} elevation={NEW_QUESTION_PAPER_ELEVATION}>
                {props.children.props.children[1]}
                <Box component="span" display="block" p={1} />
                <ButtonGroup className={classes.buttonGroupRightAligned} color="primary">
                  <Button
                    disabled={currentNumOfAnswers === MIN_NUM_OF_ANSWERS}
                    onClick={() => onRemoveAnswerClick(currentNumOfAnswers, setCurrentNumOfAnswers)}
                    variant="outlined"
                  >
                    {dict.answers.buttons.remove}
                  </Button>
                  <Button
                    disabled={currentNumOfAnswers === MAX_NUM_OF_ANSWERS}
                    onClick={() => onAddAnswerClick(currentNumOfAnswers, setCurrentNumOfAnswers)}
                    variant="outlined"
                  >
                    {dict.answers.buttons.add}
                  </Button>
                </ButtonGroup>
              </Paper>
            </Grid>
            <Grid item>
              <Paper className={classes.paper} elevation={NEW_QUESTION_PAPER_ELEVATION}>
                {props.children.props.children[2]}
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
        <CardActions>
          <ButtonGroup color="primary" fullWidth>
            <Button disabled={disableResetButton} onClick={onResetButtonClick} variant="outlined">
              {dict.actions.reset}
            </Button>
            <Button onClick={onPreviewButtonClick} variant="contained">
              {dict.actions.preview}
            </Button>
          </ButtonGroup>
        </CardActions>
      </Card>
    </div>
  )
}

export default FormLayout
