import React, { FunctionComponent } from 'react'
import { Typography } from '@material-ui/core'

import dict from './dictionary'

const RootPage: FunctionComponent = () => (
  <>
    <Typography>{dict.introduction}</Typography>
  </>
)

export default RootPage
