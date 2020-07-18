import React from 'react'
import { Backdrop, CircularProgress } from '@material-ui/core'

import { BACKDROP_TRANSITION_DURATION } from 'utils/index'
import useStyles from './styles'

type TProps = {
  visible: boolean
}

const Spinner = ({ visible }: TProps) => {
  //
  const classes = useStyles()

  return (
    <Backdrop
      className={classes.root}
      open={visible}
      transitionDuration={BACKDROP_TRANSITION_DURATION}
      invisible
    >
      <CircularProgress color="primary" />
    </Backdrop>
  )
}

export default Spinner
