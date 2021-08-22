import React from 'react'
import { connect, useDispatch } from 'react-redux'
import Snackbar from '@material-ui/core/Snackbar'
import Alert from '@material-ui/lab/Alert'

import { AppSnackBarType, TStore, SNACK_BAR_VISIBLE_FOR } from 'utils/index'
import { toggleSnackBar } from 'client/store/actions/index'

type TProps = {
  type: AppSnackBarType
  msg: string
  link?: { text: string; href: string }
}

const AppSnackBar = ({ type, msg, link }: TProps) => {
  //
  const dispatch = useDispatch()

  if (!type || !msg) return null
  const handleClose = () => dispatch(toggleSnackBar())

  return (
    <Snackbar
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      autoHideDuration={SNACK_BAR_VISIBLE_FOR}
      open={true}
      onClose={handleClose}
    >
      <Alert elevation={6} severity={type} variant="filled">
        <div style={{ fontSize: '14px' }}>{msg}</div>
        {link && (
          <div style={{ paddingTop: '3px' }}>
            <a href={link.href} target="_new" style={{ fontSize: '14px', color: 'black' }}>
              {link.text}
            </a>
          </div>
        )}
      </Alert>
    </Snackbar>
  )
}

export default connect((store: TStore) => ({
  type: store.app.snackBar.type,
  msg: store.app.snackBar.msg,
  link: store.app.snackBar.link,
}))(AppSnackBar)
