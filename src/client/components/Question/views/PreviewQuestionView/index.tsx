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

import { T_CreateQuestionFormValues, NEW_QUESTION_PAPER_ELEVATION } from 'utils/index'
import Header from './../../components/Header'
import SingleChoiceAnswers from './../../components/SingleChoiceAnswers'
import MultipleChoiceAnswers from './../../components/MultipleChoiceAnswers'
import useStyles from './../../styles'
import dict from './../../dictionary'

type T_Props = {
  onBackButtonClick: () => void
  onSubmitButtonClick: (formValues: T_CreateQuestionFormValues) => () => void
  formValues: T_CreateQuestionFormValues
  currentNumOfAnswers: number
}

const PreviewQuestionView = ({
  onBackButtonClick,
  onSubmitButtonClick,
  formValues,
  currentNumOfAnswers,
}: T_Props) => {
  //
  const classes = useStyles()

  return (
    <div className={classes.root}>
      <Card>
        <Header preview />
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
              {dict.buttonGroup.back}
            </Button>
            <Button onClick={onSubmitButtonClick(formValues)} variant="contained">
              {dict.buttonGroup.submit}
            </Button>
          </ButtonGroup>
        </CardActions>
      </Card>
    </div>
  )
}

export default PreviewQuestionView
