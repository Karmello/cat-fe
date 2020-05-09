import React from 'react'
import { useHistory } from 'react-router-dom'
import { Button } from '@material-ui/core'

import pageConfig from 'client/components/pages/index'
import { PageKey } from 'utils/index'

const HomePage = () => {
  //
  const { push } = useHistory()

  const goToAuthPage = () => push(pageConfig[PageKey.AuthPage].path)

  return (
    <>
      root page
      <Button onClick={goToAuthPage}>Click</Button>
    </>
  )
}

export default HomePage
