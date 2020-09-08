import React from 'react'
import { Menu, Container, Dropdown } from 'semantic-ui-react'

import dict from 'client/components/dictionary'
import { APP_NAME, PageKey } from 'utils/index'

export default ({ navigateTo, handleLogout, user }) => (
  <Menu>
    <Container>
      <Menu.Item link header as="h3" onClick={() => navigateTo(PageKey.HomePage)}>
        {APP_NAME}
      </Menu.Item>
      <Menu.Item onClick={() => navigateTo(PageKey.BrowseQuestionsPage)}>{dict.browse}</Menu.Item>
      <Menu.Item onClick={() => navigateTo(PageKey.CreateQuestionPage)}>{dict.create}</Menu.Item>
      {Boolean(user) && (
        <Dropdown item text={user.username}>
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
