import React from 'react'
import { Message, Header } from 'semantic-ui-react'
import { hot } from 'react-hot-loader'

import dict from 'dictionary/index'

const Info = () => (
  <Message
    info
    icon="idea"
    header={
      <Header
        style={{ marginTop: '10px', marginBottom: '10px' }}
        as="h4"
        content={dict.homePage.info.title}
      />
    }
    content={
      <div style={{ marginBottom: '10px', textAlign: 'justify' }}>
        {dict.homePage.info.description}
      </div>
    }
  />
)

export default hot(module)(Info)
