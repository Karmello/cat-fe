import React from 'react'
import { connect } from 'react-redux'
import { useHistory } from 'react-router-dom'
import { Header, Button, Icon } from 'semantic-ui-react'

import { getPageByKey } from 'client/helpers/index'
import dict from 'client/components/dictionary'
import { PageKey, TStore } from 'utils/index'

const HomePage = ({ user }) => {
  //
  const { push } = useHistory()

  const goToAuthPage = () => push(getPageByKey(PageKey.AuthPage).path)

  return (
    <>
      <Header
        as="h2"
        dividing
        icon={<Icon name="handshake outline" color="blue" />}
        content={dict.welcomeToTheApp}
      />
      {!user && (
        <Button floated="right" color="blue" onClick={goToAuthPage}>
          {dict.myAccount}
        </Button>
      )}
    </>
  )
}

export default connect((store: TStore) => ({
  user: store.remoteData.user,
}))(HomePage)
