import React, { useEffect } from 'react'
import { Typography } from '@material-ui/core'
import { ErrorRounded } from '@material-ui/icons'

import { PageKey, ERROR_PAGE_RELOAD_DELAY } from 'utils/index'
import { getPageByKey } from 'client/helpers'
import dict from './dictionary'

const ErrorPage = () => {
  //
  useEffect(() => {
    setTimeout(() => {
      window.location.assign(getPageByKey(PageKey.RootPage).path)
    }, ERROR_PAGE_RELOAD_DELAY)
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
