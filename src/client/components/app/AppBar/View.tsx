import React from 'react'
import { Menu, Dropdown } from 'semantic-ui-react'

import dict from 'dictionary/index'
import { PageKey } from 'utils/index'

export default ({ navigateTo, handleLogout, user, disabled }) => {
  /* istanbul ignore next */
  const getOnClickHandler = (pageKey?: PageKey) =>
    pageKey ? () => navigateTo(pageKey) : () => handleLogout()

  return (
    <Menu inverted fixed="top" style={{ paddingLeft: '1em', paddingRight: '1em' }}>
      <Menu.Item
        link
        header
        as="h3"
        onClick={getOnClickHandler(PageKey.HomePage)}
        disabled={disabled}
      >
        {dict.app.appBar.menu.item1}
      </Menu.Item>
      <Menu.Item onClick={getOnClickHandler(PageKey.BrowseQuestionsPage)} disabled={disabled}>
        {dict.app.appBar.menu.item2}
      </Menu.Item>
      <Menu.Item onClick={getOnClickHandler(PageKey.CreateQuestionPage)} disabled={disabled}>
        {dict.app.appBar.menu.item3}
      </Menu.Item>
      <Menu.Menu position="right">
        {user && user.username ? (
          <Dropdown item text={user.username} disabled={disabled}>
            <Dropdown.Menu>
              <Dropdown.Item onClick={getOnClickHandler(PageKey.ProfilePage)}>
                {dict.app.appBar.menu.item4.items.item1}
              </Dropdown.Item>
              <Dropdown.Item onClick={getOnClickHandler(PageKey.SettingsPage)}>
                {dict.app.appBar.menu.item4.items.item2}
              </Dropdown.Item>
              <Dropdown.Item onClick={getOnClickHandler()}>
                {dict.app.appBar.menu.item4.items.item3}
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          <Menu.Item onClick={getOnClickHandler(PageKey.AuthPage)}>
            {dict.app.appBar.menu.item4.label}
          </Menu.Item>
        )}
      </Menu.Menu>
    </Menu>
  )
}
