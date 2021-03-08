import React from 'react'
import { connect, useDispatch } from 'react-redux'
import Snackbar from '@material-ui/core/Snackbar'
import Alert from '@material-ui/lab/Alert'

import { AppSnackBarType, TStore, SNACK_BAR_VISIBLE_FOR } from 'utils/index'
import { toggleSnackBar } from 'client/store/actions/index'

type TProps = {
  type: AppSnackBarType
  msg: string
}

const AppSnackBar = ({ type, msg }: TProps) => {
  //
  const dispatch = useDispatch()

  if (!type || !msg) return null
  /* istanbul ignore next */
  const handleClose = () => dispatch(toggleSnackBar())

  return (
    <Snackbar
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      autoHideDuration={SNACK_BAR_VISIBLE_FOR}
      open={true}
      onClose={handleClose}
    >
      <Alert elevation={6} severity={type} variant="filled">
        <span style={{ fontSize: '15px' }}>{msg}</span>
      </Alert>
    </Snackbar>
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    type: store.app.snackBar.type,
    msg: store.app.snackBar.msg,
  })
)(AppSnackBar)
