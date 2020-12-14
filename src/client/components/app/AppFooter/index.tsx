import React from 'react'
import { Segment, Container, Grid, Header, Divider } from 'semantic-ui-react'

import { APP_EMAIL } from 'utils/index'
import dict from 'client/components/dictionary'

const AppFooter = () => (
  <Segment inverted vertical>
    <Container>
      <Grid stackable inverted divided columns={4}>
        <Grid.Column width={4} textAlign="center">
          <div style={{ height: '300px' }}>
            <Header inverted dividing>
              <Header.Subheader content={dict.contact} />
            </Header>
            <a href={'mailto:' + APP_EMAIL}>{APP_EMAIL}</a>
          </div>
        </Grid.Column>
        <Grid.Column width={4}>
          <div style={{ height: '300px' }}></div>
        </Grid.Column>
        <Grid.Column width={4}>
          <div style={{ height: '300px' }}></div>
        </Grid.Column>
        <Grid.Column width={4}>
          <div style={{ height: '300px' }}></div>
        </Grid.Column>
      </Grid>
    </Container>
  </Segment>
)

export default AppFooter
