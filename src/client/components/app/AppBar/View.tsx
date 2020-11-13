import React from 'react'
import { Menu, Container, Dropdown } from 'semantic-ui-react'

import dict from 'client/components/dictionary'
import { APP_NAME, PageKey } from 'utils/index'

export default ({ navigateTo, handleLogout, user }) => {
  /* istanbul ignore next */
  const getOnClickHandler = (pageKey?: PageKey) =>
    pageKey ? () => navigateTo(pageKey) : () => handleLogout()

  return (
    <Menu>
      <Container>
        <Menu.Item link header as="h3" onClick={getOnClickHandler(PageKey.HomePage)}>
          {APP_NAME}
        </Menu.Item>
        <Menu.Item onClick={getOnClickHandler(PageKey.BrowseQuestionsPage)}>
          {dict.browse}
        </Menu.Item>
        <Menu.Item onClick={getOnClickHandler(PageKey.CreateQuestionPage)}>{dict.create}</Menu.Item>
        {Boolean(user) && (
          <Dropdown item text={user.username}>
            <Dropdown.Menu>
              <Dropdown.Item onClick={getOnClickHandler(PageKey.ProfilePage)}>
                {dict.profile}
              </Dropdown.Item>
              <Dropdown.Item onClick={getOnClickHandler(PageKey.SettingsPage)}>
                {dict.settings}
              </Dropdown.Item>
              <Dropdown.Item onClick={getOnClickHandler()}>{dict.logout}</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        )}
      </Container>
    </Menu>
  )
}
