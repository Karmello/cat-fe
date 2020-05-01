import React, { useEffect } from 'react'
import { Typography } from '@material-ui/core'
import { ErrorRounded } from '@material-ui/icons'

import dict from './dictionary'

const ErrorPage = () => {
  //
  useEffect(() => {
    setTimeout(() => {
      window.location.reload()
    }, 5000)
  }, [])

  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <div>
        <ErrorRounded fontSize="large" color="error" />
      </div>
      <div style={{ paddingLeft: '10px' }}>
        <Typography>{dict.heading}</Typography>
      </div>
    </div>
  )
}

export default ErrorPage
