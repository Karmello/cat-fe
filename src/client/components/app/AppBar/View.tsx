import React from 'react'
import { Menu, Container, Dropdown } from 'semantic-ui-react'

import dict from 'client/components/dictionary'
import { APP_NAME, PageKey } from 'utils/index'

export default ({ navigateTo, loggedIn, handleLogout }) => (
  <Menu fixed="top" inverted>
    <Container>
      <Menu.Item header as="h3">
        {APP_NAME}
      </Menu.Item>
      <Menu.Item onClick={() => navigateTo(PageKey.HomePage)}>{dict.home}</Menu.Item>
      <Dropdown item simple text={dict.questions}>
        <Dropdown.Menu>
          <Dropdown.Item onClick={() => navigateTo(PageKey.BrowseQuestionsPage)}>
            {dict.browse}
          </Dropdown.Item>
          <Dropdown.Item onClick={() => navigateTo(PageKey.CreateQuestionPage)}>
            {dict.create}
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      {loggedIn && (
        <Dropdown item simple text={dict.user}>
          <Dropdown.Menu>
            <Dropdown.Item onClick={() => navigateTo(PageKey.ProfilePage)}>
              {dict.profile}
            </Dropdown.Item>
            <Dropdown.Item onClick={() => navigateTo(PageKey.SettingsPage)}>
              {dict.settings}
            </Dropdown.Item>
            <Dropdown.Item onClick={() => handleLogout()}>{dict.logout}</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      )}
    </Container>
  </Menu>
)
