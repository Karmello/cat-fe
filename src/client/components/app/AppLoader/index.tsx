import React from 'react'
import { connect } from 'react-redux'
import { Backdrop, CircularProgress } from '@material-ui/core'

import { TStore, BACKDROP_TRANSITION_DURATION } from 'utils/index'
import useStyles from './styles'

type TProps = {
  isLoading: boolean
  appModalQuestionId: string
}

const AppLoader = ({ isLoading, appModalQuestionId }: TProps) => {
  //
  const classes = useStyles()

  return (
    <Backdrop
      className={classes.root}
      open={isLoading && !appModalQuestionId}
      transitionDuration={BACKDROP_TRANSITION_DURATION}
      invisible
    >
      <CircularProgress color="inherit" />
    </Backdrop>
  )
}

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
  appModalQuestionId: store.app.appModalQuestionId,
}))(AppLoader)
