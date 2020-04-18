import React from 'react'

import {
  Card,
  CardContent,
  CardActions,
  ButtonGroup,
  Button,
  Typography,
  Grid,
  Paper,
} from '@material-ui/core'

import { T_QuestionModel, NEW_QUESTION_PAPER_ELEVATION } from 'utils/index'
import Header from './../../components/Header'
import SingleChoiceAnswers from './../../components/SingleChoiceAnswers'
import MultipleChoiceAnswers from './../../components/MultipleChoiceAnswers'
import useStyles from './../../styles'
import dict from './../../dictionary'

type T_Props = {
  onBackButtonClick: () => void
  onCreateButtonClick: (formValues: T_QuestionModel) => () => void
  formValues: T_QuestionModel
  currentNumOfAnswers: number
}

const PreviewQuestionView = ({
  onBackButtonClick,
  onCreateButtonClick,
  formValues,
  currentNumOfAnswers,
}: T_Props) => {
  //
  const classes = useStyles()

  return (
    <div className={classes.root}>
      <Card>
        <Header
          title={dict.header.title.previewQuestion}
          subheader={dict.header.subheader.previewQuestion}
        />
        <CardContent>
          <Grid container direction="column" justify="flex-start" alignItems="stretch">
            <Grid item>
              <Paper className={classes.paper} elevation={NEW_QUESTION_PAPER_ELEVATION}>
                <Typography variant="h5">{formValues.question}</Typography>
              </Paper>
            </Grid>
            <Grid item>
              <Paper className={classes.paper} elevation={NEW_QUESTION_PAPER_ELEVATION}>
                {formValues.options.multipleChoice ? (
                  <MultipleChoiceAnswers
                    formValues={formValues}
                    currentNumOfAnswers={currentNumOfAnswers}
                  />
                ) : (
                  <SingleChoiceAnswers
                    formValues={formValues}
                    currentNumOfAnswers={currentNumOfAnswers}
                  />
                )}
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
        <CardActions>
          <ButtonGroup color="primary" fullWidth>
            <Button onClick={onBackButtonClick} variant="outlined">
              {dict.actions.back}
            </Button>
            <Button onClick={onCreateButtonClick(formValues)} variant="contained">
              {dict.actions.create}
            </Button>
          </ButtonGroup>
        </CardActions>
      </Card>
    </div>
  )
}

export default PreviewQuestionView
