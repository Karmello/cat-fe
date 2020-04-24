import React, { FunctionComponent } from 'react'
import { Grid } from '@material-ui/core'

import { Question } from 'client/components'

const CreateQuestionPage: FunctionComponent = () => (
  <Grid container direction="row" justify="center">
    <Grid item>
      <Question create />
    </Grid>
  </Grid>
)

export default CreateQuestionPage
