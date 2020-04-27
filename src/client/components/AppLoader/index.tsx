import React from 'react'
import { connect, useDispatch } from 'react-redux'
import { Backdrop, CircularProgress } from '@material-ui/core'

import { toggleLoading } from 'client/store/actions'
import { TStore, BACKDROP_TRANSITION_DURATION } from 'utils/index'
import useStyles from './styles'

const AppLoader = ({ isLoading }) => {
  //
  const classes = useStyles()
  const dispatch = useDispatch()

  const handleLoadingOff = () => dispatch(toggleLoading(false))

  return (
    <Backdrop
      className={classes.root}
      open={isLoading}
      onClick={handleLoadingOff}
      transitionDuration={BACKDROP_TRANSITION_DURATION}
      invisible
    >
      <CircularProgress color="inherit" />
    </Backdrop>
  )
}

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
}))(AppLoader)
