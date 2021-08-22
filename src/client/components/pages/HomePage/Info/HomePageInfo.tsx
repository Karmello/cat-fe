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
      <>
        <div style={{ marginBottom: '10px' }}>{dict.homePage.info.description.para1}</div>
        <div style={{ marginBottom: '10px' }}>{dict.homePage.info.description.para2}</div>
        <div style={{ marginBottom: '10px' }}>{dict.homePage.info.description.para3}</div>
      </>
    }
  />
)

export default hot(module)(Info)
