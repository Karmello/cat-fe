import React from 'react'
import { Menu, Dropdown } from 'semantic-ui-react'

import { AccountStatus } from 'atw-shared/utils'
import { PageKey } from 'client/utils'
import { navigateTo, handleLogout } from 'client/helpers'
import { useStoreData } from 'client/hooks'
import dict from 'client/dictionary'
import styles from './styles.module.css'

const TopBar = () => {
  //
  const {
    app: { currenPageKey, currentAccountStatus, error },
    environment: { DONATION_PAYMENT_LINK },
    api: { user },
  } = useStoreData()

  if (currenPageKey === PageKey.RootPage) return null

  const onDonationClick = () => window.open(DONATION_PAYMENT_LINK, '_blank')

  const getOnClickHandler = (pageKey?: PageKey) =>
    pageKey
      ? () =>
          navigateTo(
            pageKey,
            pageKey === PageKey.ProfilePage ? { _id: user._id.toString() } : null
          )
      : () => handleLogout()

  const disabled =
    currenPageKey === PageKey.ErrorPage && dict.errorPage.errors[error].reload

  return (
    <Menu inverted fixed="top" style={{ paddingLeft: '1em', paddingRight: '1em' }}>
      <Menu.Item
        className={styles.appNameContainer}
        link
        header
        as="h3"
        onClick={getOnClickHandler(PageKey.HomePage)}
        disabled={disabled}
      >
        {dict.app.appBar.appName}
      </Menu.Item>
      <Menu.Item
        onClick={getOnClickHandler(PageKey.BrowseQuestionsPage)}
        disabled={disabled}
      >
        {dict.app.appBar.browse}
      </Menu.Item>
      <Menu.Item
        onClick={getOnClickHandler(PageKey.CreateQuestionPage)}
        disabled={disabled}
      >
        {dict.app.appBar.create}
      </Menu.Item>
      <Menu.Menu position="right">
        <Dropdown item text={dict.app.appBar.menu.label} disabled={disabled}>
          <Dropdown.Menu>
            {currentAccountStatus !== AccountStatus.UNKNOWN && (
              <>
                <Dropdown.Item onClick={getOnClickHandler(PageKey.ProfilePage)}>
                  {dict.app.appBar.menu.items.profile}
                </Dropdown.Item>
                <Dropdown.Item onClick={getOnClickHandler(PageKey.SettingsPage)}>
                  {dict.app.appBar.menu.items.settings}
                </Dropdown.Item>
              </>
            )}
            {currentAccountStatus === AccountStatus.PAID && (
              <Dropdown.Item onClick={onDonationClick}>
                {dict.app.appBar.menu.items.donation}
              </Dropdown.Item>
            )}
            <Dropdown.Item onClick={getOnClickHandler(PageKey.AbouPage)}>
              {dict.app.appBar.menu.items.about}
            </Dropdown.Item>
            <Dropdown.Divider />
            {currentAccountStatus !== AccountStatus.UNKNOWN ? (
              <Dropdown.Item onClick={getOnClickHandler()}>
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

export default TopBar
