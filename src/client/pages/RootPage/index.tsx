import React, { FunctionComponent } from 'react'
import { Grid } from '@material-ui/core'

import { Question } from 'client/components'

const RootPage: FunctionComponent = () => (
  <Grid container direction="row" justify="center">
    <Grid item>
      <Question create />
    </Grid>
    <Grid>
      <Question />
    </Grid>
  </Grid>
)

export default RootPage
