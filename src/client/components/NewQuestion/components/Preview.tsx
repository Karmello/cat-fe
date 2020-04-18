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

import { T_NewQuestionFormValues, NEW_QUESTION_PAPER_ELEVATION } from 'utils/index'
import dict from './../dictionary'
import useStyles from './../styles'
import Header from './Header'
import SingleChoiceAnswers from './SingleChoiceAnswers'
import MultipleChoiceAnswers from './MultipleChoiceAnswers'

type T_Props = {
  onBackButtonClick: () => void
  onSubmitButtonClick: (formValues: T_NewQuestionFormValues) => () => void
  formValues: T_NewQuestionFormValues
  currentNumOfAnswers: number
}

const Preview = ({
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

export default Preview
