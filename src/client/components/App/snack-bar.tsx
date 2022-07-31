import React, { useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Snackbar as MaterialSnackbar } from '@material-ui/core'
import Alert from '@material-ui/lab/Alert'

import { toggleSnackBar } from 'client/store/actions'
import { useStoreData } from 'client/hooks'

const msgStyle = { fontSize: '14px' }
const linkContainerStyle = { paddingTop: '3px' }
const linkStyle = { fontSize: '14px', color: 'black' }

const SnackBar = () => {
  const {
    app: {
      snackBar: { type, msg, link },
    },
  } = useStoreData()

  const dispatch = useDispatch()
  const onClose = () => dispatch(toggleSnackBar())

  return useMemo(() => {
    if (!type || !msg) return null

    return (
      <MaterialSnackbar
        open={true}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        onClose={onClose}
      >
        <Alert elevation={6} severity={type} variant="filled">
          <div style={msgStyle}>{msg}</div>
          {link && (
            <div style={linkContainerStyle}>
              <a href={link.href} target="_new" style={linkStyle}>
                {link.text}
              </a>
            </div>
          )}
        </Alert>
      </MaterialSnackbar>
    )
  }, [type, msg, link])
}

export default SnackBar
