import React from 'react'

import {
  Card,
  CardContent,
  CardActions,
  Grid,
  Paper,
  Typography,
  ButtonGroup,
  Button,
} from '@material-ui/core'

import { T_QuestionModel, NEW_QUESTION_PAPER_ELEVATION } from 'utils/index'

import Header from './../../components/Header'
import useStyles from './../../styles'
import dict from '../../dictionary'

type T_Props = {
  inputData: T_QuestionModel
}

const AnswerQuestionView = ({ inputData }: T_Props) => {
  //
  const classes = useStyles()

  return (
    <div className={classes.root}>
      <Card>
        <Header
          title={dict.header.title.answerQuestion(inputData.id)}
          subheader={dict.header.subheader.answerQuestion}
        />
        <CardContent>
          <Grid container direction="column" justify="flex-start" alignItems="stretch">
            <Grid item>
              <Paper className={classes.paper} elevation={NEW_QUESTION_PAPER_ELEVATION}>
                <Typography variant="h5">{inputData.question}</Typography>
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
        <CardActions>
          <ButtonGroup color="primary" fullWidth>
            <Button variant="contained">{dict.actions.answer}</Button>
          </ButtonGroup>
        </CardActions>
      </Card>
    </div>
  )
}

export default AnswerQuestionView
