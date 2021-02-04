import React from 'react'
import { Message, Segment, Header } from 'semantic-ui-react'

import dict from 'dictionary/index'

export default () => (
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
    content={<Segment basic content={dict.homePage.info.description} style={{ paddingTop: 0 }} />}
  />
)
