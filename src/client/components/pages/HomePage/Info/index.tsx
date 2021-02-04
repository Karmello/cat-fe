import React from 'react'
import { Button, Divider, Message, Segment, Header } from 'semantic-ui-react'

import { PageKey } from 'utils/index'
import { navigateTo } from 'client/helpers/index'
import dict from 'dictionary/index'

export default ({ user }) => {
  //
  const goToAuthPage = () => navigateTo(PageKey.AuthPage)

  return (
    <>
      <Message
        info
        icon="idea"
        header={
          <Segment
            basic
            content={<Header as="h4" content={dict.homePage.info.title} />}
            style={{ paddingBottom: 0 }}
          />
        }
        content={
          <Segment basic content={dict.homePage.info.description} style={{ paddingTop: 0 }} />
        }
      />
      <Divider hidden />
      <Segment basic style={{ padding: 0 }}>
        <Button floated="right" color="blue" disabled={Boolean(user)} onClick={goToAuthPage}>
          {dict.homePage.buttons.myAccount}
        </Button>
      </Segment>
    </>
  )
}
