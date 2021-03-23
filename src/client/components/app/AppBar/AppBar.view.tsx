import React from 'react'
import { Menu, Dropdown, Divider } from 'semantic-ui-react'

import dict from 'dictionary/index'
import { PageKey } from 'utils/index'

export default ({ navigateTo, handleLogout, user, disabled }) => {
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
        {dict.app.appBar.appName}
      </Menu.Item>
      <Menu.Item onClick={getOnClickHandler(PageKey.BrowseQuestionsPage)} disabled={disabled}>
        {dict.app.appBar.browse}
      </Menu.Item>
      <Menu.Item onClick={getOnClickHandler(PageKey.CreateQuestionPage)} disabled={disabled}>
        {dict.app.appBar.create}
      </Menu.Item>
      <Menu.Menu position="right">
        <Dropdown item text={dict.app.appBar.menu.label} disabled={disabled}>
          <Dropdown.Menu>
            {user && user.username && (
              <>
                <Dropdown.Item onClick={getOnClickHandler(PageKey.ProfilePage)}>
                  {dict.app.appBar.menu.items.profile}
                </Dropdown.Item>
                <Dropdown.Item onClick={getOnClickHandler(PageKey.SettingsPage)}>
                  {dict.app.appBar.menu.items.settings}
                </Dropdown.Item>
              </>
            )}
            <Dropdown.Item onClick={getOnClickHandler(PageKey.DonationPage)}>
              {dict.app.appBar.menu.items.donation}
            </Dropdown.Item>
            <Dropdown.Divider />
            {user && user.username ? (
              <Dropdown.Item onClick={getOnClickHandler(PageKey.AuthPage)}>
                {dict.app.appBar.menu.items.logout}
              </Dropdown.Item>
            ) : (
              <Dropdown.Item onClick={getOnClickHandler(PageKey.AuthPage)}>
                {dict.app.appBar.menu.items.login}
              </Dropdown.Item>
            )}
          </Dropdown.Menu>
        </Dropdown>
      </Menu.Menu>
    </Menu>
  )
}
