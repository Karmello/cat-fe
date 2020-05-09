import React, { useEffect } from 'react'
import { Typography } from '@material-ui/core'
import { ErrorRounded } from '@material-ui/icons'

import { PageKey } from 'utils/index'
import pageConfig from 'client/components/pages/index'
import dict from './dictionary'

const ErrorPage = () => {
  //
  useEffect(() => {
    setTimeout(() => {
      window.location.assign(pageConfig[PageKey.RootPage].path)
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
