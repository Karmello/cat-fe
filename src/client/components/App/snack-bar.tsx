import React from 'react'
import { useDispatch } from 'react-redux'
import { Snackbar as MaterialSnackbar } from '@material-ui/core'
import Alert from '@material-ui/lab/Alert'

import { toggleSnackBar } from 'client/store/actions/index'
import { useStoreData } from 'client/hooks'

const SnackBar = () => {
  //
  const {
    app: {
      snackBar: { type, msg, link },
    },
  } = useStoreData()

  const dispatch = useDispatch()

  if (!type || !msg) return null

  const handleClose = () => dispatch(toggleSnackBar())

  return (
    <MaterialSnackbar anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} open={true} onClose={handleClose}>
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
    </MaterialSnackbar>
  )
}

export default SnackBar
