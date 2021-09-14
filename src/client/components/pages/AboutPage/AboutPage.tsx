import React from 'react'
import { Message, Header, Divider, Icon } from 'semantic-ui-react'

import dict from 'dictionary/index'

export default () => (
  <>
    <Message
      success
      header={
        <Header
          style={{ marginTop: '10px', marginBottom: '20px' }}
          icon={<Icon name="idea" color="brown" />}
          as="h4"
          content={dict.aboutPage.idea.title}
        />
      }
      content={
        <div style={{ marginLeft: '10px', marginRight: '10px' }}>
          <div style={{ marginBottom: '10px' }}>{dict.aboutPage.idea.description.para1}</div>
          <div style={{ marginBottom: '10px' }}>{dict.aboutPage.idea.description.para2}</div>
          <div style={{ marginBottom: '10px' }}>{dict.aboutPage.idea.description.para3}</div>
        </div>
      }
    />
    <Divider hidden />
    <Message
      success
      header={
        <Header
          style={{ marginTop: '10px', marginBottom: '20px' }}
          icon={<Icon name="idea" color="brown" />}
          as="h4"
          content={dict.aboutPage.rules.title}
        />
      }
      content={
        <div style={{ marginLeft: '10px', marginRight: '10px' }}>
          <div style={{ marginBottom: '10px' }}>{dict.aboutPage.rules.description.para1}</div>
        </div>
      }
    />
  </>
)
