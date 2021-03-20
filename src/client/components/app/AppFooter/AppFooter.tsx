import React from 'react'
import { Segment, Container, Grid, Header } from 'semantic-ui-react'

import { APP_EMAIL } from 'utils/index'
import dict from 'dictionary/index'

const AppFooter = () => (
  <Segment inverted vertical>
    <Grid stackable centered inverted divided columns={1}>
      <Grid.Column width={4} textAlign="center">
        <div style={{ height: '200px' }}>
          <Header inverted dividing>
            <Header.Subheader content={dict.app.appFooter.section1.header} />
          </Header>
          <a href={'mailto:' + APP_EMAIL}>{APP_EMAIL}</a>
        </div>
      </Grid.Column>
    </Grid>
  </Segment>
)

export default AppFooter
