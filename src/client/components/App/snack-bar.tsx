import { useCallback, useMemo } from 'react'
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

  const onClose = useCallback(() => {
    dispatch(toggleSnackBar())
  }, [dispatch])

  return useMemo(() => {
    if (!type || !msg) return null

    const Link = link ? (
      <div style={linkContainerStyle}>
        <a href={link.href} target="_blank" rel="noreferrer" style={linkStyle}>
          {link.text}
        </a>
      </div>
    ) : null

    return (
      <MaterialSnackbar
        open={true}
        autoHideDuration={10000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        onClose={onClose}
      >
        <Alert elevation={6} severity={type} variant="filled">
          <div style={msgStyle}>{msg}</div>
          {Link}
        </Alert>
      </MaterialSnackbar>
    )
  }, [type, msg, link, onClose])
}

export default SnackBar
