import React from 'react'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Header, Button } from 'semantic-ui-react'

import { getPageByKey } from 'client/helpers/index'
import dict from 'client/components/dictionary'
import { PageKey, TStore } from 'utils/index'

const HomePage = ({ user }) => {
  //
  const { push } = useHistory()

  const goToAuthPage = () => push(getPageByKey(PageKey.AuthPage).path)

  return (
    <>
      <Header as="h1" dividing>
        {dict.welcomeToTheApp}
      </Header>
      {!user && (
        <Button size="large" floated="right" color="blue" onClick={goToAuthPage}>
          {dict.loginOrRegister}
        </Button>
      )}
    </>
  )
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
}))(HomePage)
