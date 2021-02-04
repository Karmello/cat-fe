import React from 'react'
import { Header, Icon, Step } from 'semantic-ui-react'

import dict from 'dictionary/index'

export default () => (
  <Step.Group fluid widths="3">
    <Step>
      <Step.Content>
        <Header as="h4">
          <div style={{ marginBottom: '8px' }}>
            <span style={{ marginRight: '5px' }}>{dict.homePage.steps.browse.title}</span>
            <Icon name="search" color="red" />
          </div>
          <Header.Subheader>{dict.homePage.steps.browse.description}</Header.Subheader>
        </Header>
      </Step.Content>
    </Step>
    <Step>
      <Step.Content>
        <Step.Title>
          <Header as="h4">
            <div style={{ marginBottom: '8px' }}>
              <span style={{ marginRight: '5px' }}>{dict.homePage.steps.answer.title}</span>
              <Icon name="checkmark" color="red" />
            </div>
            <Header.Subheader>{dict.homePage.steps.answer.description}</Header.Subheader>
          </Header>
        </Step.Title>
      </Step.Content>
    </Step>
    <Step>
      <Step.Content>
        <Step.Title>
          <Header as="h4">
            <div style={{ marginBottom: '8px' }}>
              <span style={{ marginRight: '5px' }}>{dict.homePage.steps.create.title}</span>
              <Icon name="write" color="red" />
            </div>
            <Header.Subheader>{dict.homePage.steps.create.description}</Header.Subheader>
          </Header>
        </Step.Title>
      </Step.Content>
    </Step>
  </Step.Group>
)
