import React, { FunctionComponent } from 'react'
import { Grid } from '@material-ui/core'

import { Question } from 'client/components'

const BrowseQuestionsPage: FunctionComponent = () => (
  <Grid container direction="row" justify="center">
    <Grid item>
      <Question />
    </Grid>
  </Grid>
)

export default BrowseQuestionsPage
