import React from 'react'
import { Header, Icon, Grid } from 'semantic-ui-react'
import { hot } from 'react-hot-loader'

import dict from 'dictionary/index'

const Steps = () => (
  <Grid columns="3" stackable divided padded>
    <Grid.Column>
      <Header as="h4">
        <div style={{ marginBottom: '8px' }}>
          <span style={{ marginRight: '8px' }}>{dict.homePage.steps.browse.title}</span>
          <Icon name="search" color="red" />
        </div>
        <Header.Subheader>{dict.homePage.steps.browse.description}</Header.Subheader>
      </Header>
    </Grid.Column>
    <Grid.Column>
      <Header as="h4">
        <div style={{ marginBottom: '8px' }}>
          <span style={{ marginRight: '8px' }}>{dict.homePage.steps.answer.title}</span>
          <Icon name="checkmark" color="red" />
        </div>
        <Header.Subheader>{dict.homePage.steps.answer.description}</Header.Subheader>
      </Header>
    </Grid.Column>
    <Grid.Column>
      <Header as="h4">
        <div style={{ marginBottom: '8px' }}>
          <span style={{ marginRight: '8px' }}>{dict.homePage.steps.create.title}</span>
          <Icon name="write" color="red" />
        </div>
        <Header.Subheader>{dict.homePage.steps.create.description}</Header.Subheader>
      </Header>
    </Grid.Column>
  </Grid>
)

export default hot(module)(Steps)
