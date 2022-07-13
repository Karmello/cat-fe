import React from 'react'
import { Message, Header, Divider, Icon, SemanticICONS } from 'semantic-ui-react'

import dict from 'dictionary/index'

const AboutPage = () => (
  <>
    {dict.aboutPage.sections.map((section: { icon: SemanticICONS; header: string; content: string[] }) => (
      <>
        <Message
          success
          header={
            <Header
              style={{ marginTop: '10px', marginBottom: '20px' }}
              icon={section.icon && <Icon name={section.icon} color="brown" />}
              as="h4"
              content={section.header}
            />
          }
          content={
            section.content ? (
              <div style={{ marginLeft: '10px', marginRight: '10px' }}>
                {section.content.map((paragraph: string, i: number) => (
                  <div key={i} style={{ marginBottom: '10px' }}>
                    {paragraph}
                  </div>
                ))}
              </div>
            ) : null
          }
        />
        <Divider hidden />
      </>
    ))}
  </>
)

export default AboutPage
