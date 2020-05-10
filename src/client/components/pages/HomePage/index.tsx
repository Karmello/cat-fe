import React from 'react'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Button } from '@material-ui/core'

import { getPageByKey } from 'client/helpers/index'
import { PageKey, TStore } from 'utils/index'

const HomePage = ({ userData }) => {
  //
  const { push } = useHistory()

  const goToAuthPage = () => push(getPageByKey(PageKey.AuthPage).path)

  return (
    <>
      home page
      {!userData && <Button onClick={goToAuthPage}>Click</Button>}
    </>
  )
}

export default connect((store: TStore) => ({
  userData: store.remoteData.user,
}))(HomePage)
